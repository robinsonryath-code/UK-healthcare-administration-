import { useState, useRef } from "react";
import { useListMedia, useCreateMedia, useDeleteMedia, getListMediaQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Upload, Trash2, Image as ImageIcon, Play, Lock, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";

const ADMIN_PASSWORD = "ukagency2024";

function UploadForm({ onUploaded }: { onUploaded: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [mediaType, setMediaType] = useState<"photo" | "video">("photo");
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "saving" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const createMedia = useCreateMedia();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;

    setStatus("uploading");
    setErrorMsg("");

    try {
      // Step 1: Get presigned URL
      const urlRes = await fetch("/api/storage/uploads/request-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: file.name, size: file.size, contentType: file.type }),
      });
      if (!urlRes.ok) throw new Error("Failed to get upload URL");
      const { uploadURL, objectPath } = await urlRes.json();

      // Step 2: Upload file directly to GCS
      const uploadRes = await fetch(uploadURL, {
        method: "PUT",
        body: file,
        headers: { "Content-Type": file.type },
      });
      if (!uploadRes.ok) throw new Error("Upload to storage failed");

      // Step 3: Save metadata
      setStatus("saving");
      await createMedia.mutateAsync({ data: { title, description, media_type: mediaType, object_path: objectPath } });

      setStatus("done");
      setTitle("");
      setDescription("");
      setFile(null);
      if (fileRef.current) fileRef.current.value = "";
      onUploaded();

      setTimeout(() => setStatus("idle"), 3000);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Upload failed");
      setStatus("error");
    }
  }

  return (
    <Card className="border-none shadow-md">
      <CardContent className="p-6">
        <h2 className="font-serif text-xl font-bold text-primary mb-6 flex items-center gap-2">
          <Upload className="w-5 h-5" />
          Upload New Media
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Type selector */}
          <div className="flex gap-3">
            {(["photo", "video"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => { setMediaType(t); setFile(null); if (fileRef.current) fileRef.current.value = ""; }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-colors ${
                  mediaType === t
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-muted-foreground border-border hover:border-primary hover:text-primary"
                }`}
              >
                {t === "photo" ? <ImageIcon className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          {/* File picker */}
          <div>
            <Label className="mb-2 block text-sm font-medium">
              {mediaType === "photo" ? "Photo" : "Video"} file
            </Label>
            <input
              ref={fileRef}
              type="file"
              accept={mediaType === "photo" ? "image/*" : "video/*"}
              required
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-primary file:text-white hover:file:bg-primary/90 cursor-pointer"
            />
            {file && (
              <p className="text-xs text-muted-foreground mt-1">
                Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(1)} MB)
              </p>
            )}
          </div>

          {/* Title */}
          <div>
            <Label className="mb-2 block text-sm font-medium">Title (optional)</Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Team at London office"
              className="bg-gray-50"
            />
          </div>

          {/* Description */}
          <div>
            <Label className="mb-2 block text-sm font-medium">Description (optional)</Label>
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description..."
              className="bg-gray-50"
            />
          </div>

          {/* Status */}
          {status === "done" && (
            <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
              <CheckCircle2 className="w-4 h-4" />
              Uploaded successfully!
            </div>
          )}
          {status === "error" && (
            <div className="flex items-center gap-2 text-destructive text-sm">
              <AlertCircle className="w-4 h-4" />
              {errorMsg}
            </div>
          )}

          <Button
            type="submit"
            disabled={!file || status === "uploading" || status === "saving"}
            className="w-full bg-primary hover:bg-primary/90 h-11"
          >
            {status === "uploading" && <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Uploading file...</>}
            {status === "saving" && <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Saving...</>}
            {(status === "idle" || status === "done" || status === "error") && (
              <><Upload className="w-4 h-4 mr-2" />Upload {mediaType}</>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function MediaGrid() {
  const queryClient = useQueryClient();
  const { data: media, isLoading } = useListMedia({ query: { queryKey: getListMediaQueryKey() } });
  const deleteMedia = useDeleteMedia();

  async function handleDelete(id: number) {
    if (!confirm("Delete this item?")) return;
    await deleteMedia.mutateAsync({ id });
    queryClient.invalidateQueries({ queryKey: getListMediaQueryKey() });
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="aspect-square bg-gray-200 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (!media?.length) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <ImageIcon className="w-10 h-10 mx-auto mb-3 opacity-30" />
        <p>No media uploaded yet. Use the form above to add your first photo or video.</p>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-8">
      {/* Photos */}
      {media.filter(m => m.media_type === "photo").length > 0 && (
        <div>
          <h3 className="font-semibold text-primary mb-4 flex items-center gap-2">
            <ImageIcon className="w-4 h-4" /> Photos ({media.filter(m => m.media_type === "photo").length})
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {media.filter(m => m.media_type === "photo").map((item) => (
              <div key={item.id} className="group relative aspect-square rounded-xl overflow-hidden bg-gray-200 shadow-sm">
                <img src={`/api/storage${item.object_path}`} alt={item.title || ""} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-3">
                  {item.title && <p className="text-white text-xs font-medium text-center">{item.title}</p>}
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="flex items-center gap-1.5 bg-red-600 text-white text-xs px-3 py-1.5 rounded-full hover:bg-red-700 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Videos */}
      {media.filter(m => m.media_type === "video").length > 0 && (
        <div>
          <h3 className="font-semibold text-primary mb-4 flex items-center gap-2">
            <Play className="w-4 h-4" /> Videos ({media.filter(m => m.media_type === "video").length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {media.filter(m => m.media_type === "video").map((item) => (
              <div key={item.id} className="rounded-xl overflow-hidden shadow-sm bg-gray-900">
                <video src={`/api/storage${item.object_path}`} controls className="w-full aspect-video object-cover" preload="metadata" />
                <div className="p-3 flex items-center justify-between">
                  <div>
                    {item.title && <p className="text-white text-sm font-medium">{item.title}</p>}
                    {item.description && <p className="text-gray-400 text-xs">{item.description}</p>}
                  </div>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="flex items-center gap-1.5 bg-red-600 text-white text-xs px-3 py-1.5 rounded-full hover:bg-red-700 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminGallery() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [wrongPw, setWrongPw] = useState(false);
  const queryClient = useQueryClient();

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      setWrongPw(false);
    } else {
      setWrongPw(true);
    }
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-sm border-none shadow-lg">
          <CardContent className="p-8">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-primary text-center mb-2">Admin Area</h1>
            <p className="text-muted-foreground text-center text-sm mb-6">Enter the admin password to manage gallery media.</p>

            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                type="password"
                placeholder="Admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={wrongPw ? "border-destructive" : ""}
              />
              {wrongPw && (
                <p className="text-destructive text-xs flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> Incorrect password
                </p>
              )}
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                Sign In
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-primary text-primary-foreground py-12 mb-8">
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <div>
            <Badge className="mb-2 bg-white/15 text-white border-white/20">Admin</Badge>
            <h1 className="font-serif text-3xl font-bold">Gallery Manager</h1>
          </div>
          <Button variant="outline" className="border-white/30 text-white hover:bg-white/10" onClick={() => setAuthed(false)}>
            Sign Out
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <UploadForm onUploaded={() => queryClient.invalidateQueries({ queryKey: getListMediaQueryKey() })} />
        <MediaGrid />
      </div>
    </div>
  );
}
