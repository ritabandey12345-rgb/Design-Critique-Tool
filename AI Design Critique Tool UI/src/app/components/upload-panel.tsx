import { useRef, useState } from "react";
import { Upload, Image as ImageIcon, Loader2, Globe } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface UploadPanelProps {
  onUpload: (file: File) => void;
  onAnalyzeUrl: (url: string) => void;
  uploadedImage: string | null;
  websiteUrl: string;
  isAnalyzing: boolean;
}

export function UploadPanel({ onUpload, onAnalyzeUrl, uploadedImage, websiteUrl, isAnalyzing }: UploadPanelProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      onUpload(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpload(file);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (urlInput.trim()) {
      onAnalyzeUrl(urlInput.trim());
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-6 text-xl text-gray-900">Upload Design or Enter URL</h2>

        <Tabs defaultValue="image" className="w-full">
          <TabsList className="mb-6 grid w-full grid-cols-2">
            <TabsTrigger value="image">
              <Upload className="mr-2 h-4 w-4" />
              Upload Image
            </TabsTrigger>
            <TabsTrigger value="url">
              <Globe className="mr-2 h-4 w-4" />
              Website URL
            </TabsTrigger>
          </TabsList>

          <TabsContent value="image">
            {/* Drag and Drop Area */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative mb-6 flex min-h-[280px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed transition-colors ${
                isDragging
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-300 bg-gray-50 hover:border-gray-400"
              }`}
              onClick={handleButtonClick}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />

              <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
                  <Upload className="h-7 w-7 text-blue-600" />
                </div>
                <p className="mb-2 text-gray-900">
                  Drag and drop your design here
                </p>
                <p className="mb-4 text-sm text-gray-500">
                  or click to browse files
                </p>
                <p className="text-xs text-gray-400">
                  Supports PNG, JPG, WebP up to 10MB
                </p>
              </div>
            </div>

            <Button
              onClick={handleButtonClick}
              className="w-full rounded-lg bg-blue-600 py-6 text-white hover:bg-blue-700"
            >
              <Upload className="mr-2 h-5 w-5" />
              Upload Design
            </Button>
          </TabsContent>

          <TabsContent value="url">
            <form onSubmit={handleUrlSubmit} className="space-y-6">
              <div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
                  <Globe className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="mb-2 text-gray-900">
                  Analyze Live Website
                </h3>
                <p className="mb-6 text-center text-sm text-gray-500">
                  Enter a website URL to capture and analyze its UX design and Walmart brand compliance
                </p>

                <div className="w-full max-w-md">
                  <Input
                    type="url"
                    placeholder="https://example.com"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    className="mb-4 h-12 rounded-lg border-gray-300 px-4"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={!urlInput.trim() || isAnalyzing}
                className="w-full rounded-lg bg-blue-600 py-6 text-white hover:bg-blue-700 disabled:opacity-50"
              >
                <Globe className="mr-2 h-5 w-5" />
                Analyze Website
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </div>

      {/* Image Preview */}
      {uploadedImage && (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg text-gray-900">Preview</h3>
            {isAnalyzing && (
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing...
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
            <img
              src={uploadedImage}
              alt="Uploaded design"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      )}

      {/* URL Preview */}
      {websiteUrl && !uploadedImage && (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg text-gray-900">Analyzing Website</h3>
            {isAnalyzing && (
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <Loader2 className="h-4 w-4 animate-spin" />
                Capturing & Analyzing...
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
            <Globe className="h-5 w-5 text-gray-400" />
            <span className="truncate text-sm text-gray-700">{websiteUrl}</span>
          </div>
        </div>
      )}

      {/* Empty State for Preview */}
      {!uploadedImage && !websiteUrl && (
        <div className="flex min-h-[200px] items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white">
          <div className="text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
              <ImageIcon className="h-6 w-6 text-gray-400" />
            </div>
            <p className="text-sm text-gray-500">No design selected yet</p>
          </div>
        </div>
      )}
    </div>
  );
}