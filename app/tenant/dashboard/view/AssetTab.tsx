"use client";

import { useRef, useState } from "react";
import {
  Upload,
  Download,
  FileText,
  Tag,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

/* ======================================================
   TYPES
====================================================== */

type Asset = {
  file: File;
  tags: string[];
};

/* ======================================================
   COMPONENT
====================================================== */

export default function AssetsTab() {
  const fileRef = useRef<HTMLInputElement>(null);

  const [assets, setAssets] = useState<Asset[]>([]);
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);

  /* ⭐ CHIP TAG STATE (new) */
  const [tagInput, setTagInput] = useState("");
  const [pendingTags, setPendingTags] = useState<string[]>([]);

  /* ======================================================
     Upload select
  ====================================================== */

  const handleSelect = (files: FileList | null) => {
    if (!files) return;
    setPendingFiles(Array.from(files));
  };

  /* ======================================================
     Tag logic (chips)
  ====================================================== */

  const addTag = (value: string) => {
    const tag = value.trim();
    if (!tag) return;

    setPendingTags((prev) =>
      prev.includes(tag) ? prev : [...prev, tag]
    );
  };

  const removeTag = (tag: string) => {
    setPendingTags((prev) => prev.filter((t) => t !== tag));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(tagInput);
      setTagInput("");
    }

    /* backspace remove last chip */
    if (e.key === "Backspace" && !tagInput && pendingTags.length) {
      setPendingTags((prev) => prev.slice(0, -1));
    }
  };

  /* ======================================================
     Confirm ingestion
  ====================================================== */

  const confirmUpload = () => {
    const newAssets: Asset[] = pendingFiles.map((file) => ({
      file,
      tags: pendingTags,
    }));

    setAssets((prev) => [...prev, ...newAssets]);

    setPendingFiles([]);
    setPendingTags([]);
    setTagInput("");
  };

  const cancelUpload = () => {
    setPendingFiles([]);
    setPendingTags([]);
    setTagInput("");
  };

  /* ======================================================
     Download
  ====================================================== */

  const download = (file: File) => {
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  /* ======================================================
     UI
  ====================================================== */

  return (
    <div className="space-y-6">
      {/* ================= HEADER ================= */}

      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold">Assets</h3>

        <Button onClick={() => fileRef.current?.click()}>
          <Upload className="size-4 mr-2" />
          Upload
        </Button>

        <input
          hidden
          multiple
          type="file"
          ref={fileRef}
          onChange={(e) => handleSelect(e.target.files)}
        />
      </div>

      {/* ======================================================
         INGESTION PANEL (IMPROVED CHIP INPUT)
      ====================================================== */}

      {pendingFiles.length > 0 && (
        <Card className="rounded-2xl border-2 border-primary shadow-lg p-5 space-y-5">
          {/* file row */}
          {pendingFiles.map((file) => (
            <div
              key={file.name}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <FileText className="size-5 text-muted-foreground" />
                <span className="font-medium text-sm">{file.name}</span>
              </div>

              <button onClick={cancelUpload}>
                <X className="size-4 text-muted-foreground" />
              </button>
            </div>
          ))}

          {/* TAG INPUT */}
          <div className="space-y-2">
            <div className="text-xs font-semibold tracking-wider text-muted-foreground">
              METADATA TAGS
            </div>

            <div className="border rounded-xl px-3 py-2 flex flex-wrap gap-2 focus-within:ring-2 ring-primary/40">
              {pendingTags.map((tag) => (
                <Badge
                  key={tag}
                  className="gap-1 bg-primary text-primary-foreground"
                >
                  {tag}
                  <X
                    className="size-3 cursor-pointer"
                    onClick={() => removeTag(tag)}
                  />
                </Badge>
              ))}

              <input
                className="flex-1 outline-none text-sm bg-transparent min-w-[120px]"
                placeholder="Type tag and press comma..."
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
          </div>

          <Button
            onClick={confirmUpload}
            className="w-full bg-black text-white hover:bg-black/90"
          >
            CONFIRM INGESTION
          </Button>
        </Card>
      )}

      {/* ======================================================
         EMPTY
      ====================================================== */}

      {assets.length === 0 && pendingFiles.length === 0 && (
        <Card className="h-36 flex items-center justify-center text-muted-foreground border-dashed rounded-2xl">
          No assets uploaded yet
        </Card>
      )}

      {/* ======================================================
         GRID (readonly tags)
      ====================================================== */}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {assets.map((asset, index) => (
          <Card
            key={`${asset.file.name}-${index}`}
            className="rounded-2xl border shadow-sm p-4 space-y-3 hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <FileText className="size-5 text-muted-foreground" />
                <span className="text-sm font-medium truncate">
                  {asset.file.name}
                </span>
              </div>

              <Button
                size="icon"
                variant="ghost"
                onClick={() => download(asset.file)}
              >
                <Download className="size-4" />
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {asset.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="gap-1">
                  <Tag className="size-3" />
                  {tag}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}