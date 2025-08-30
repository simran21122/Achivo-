import { useCallback, useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UploadCloud, FileText, Tag } from "lucide-react";

function detectType(name: string) {
  const n = name.toLowerCase();
  if (n.includes("intern")) return "Internship";
  if (n.includes("workshop")) return "Workshop";
  if (n.includes("hackathon")) return "Hackathon";
  if (n.includes("paper") || n.includes("research")) return "Research";
  return "Certificate";
}

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const [hover, setHover] = useState(false);

  const onFile = useCallback((f: File) => setFile(f), []);

  const onDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setHover(false);
    const f = e.dataTransfer.files?.[0];
    if (f) onFile(f);
  };

  const keywords = useMemo(() => (file ? ["AI", "React", "Internship", "Leadership"].slice(0, 3 + (file.name.length % 2)) : []), [file]);

  return (
    <AppLayout>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Upload Certificate</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <label onDragOver={(e) => { e.preventDefault(); setHover(true); }} onDragLeave={() => setHover(false)} onDrop={onDrop} className={`grid h-48 place-items-center rounded-xl border-2 border-dashed ${hover ? 'border-primary bg-primary/5' : 'border-border'} cursor-pointer p-6 text-center`}>
              <div>
                <UploadCloud className="mx-auto mb-2 h-8 w-8 text-primary" />
                <p className="text-sm text-muted-foreground">Drag & drop your certificate here, or click to browse.</p>
              </div>
              <input className="hidden" type="file" accept="image/*,.pdf" onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); }} />
            </label>
            <div className="flex items-center gap-2">
              <Input readOnly value={file ? file.name : "No file selected"} />
              <Button onClick={() => document.querySelector<HTMLInputElement>('label input[type=file]')?.click()}>Browse</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI Detection</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {file ? (
              <div className="space-y-3">
                <div className="rounded-lg border p-4">
                  <div className="flex items-center justify-between">
                    <div className="font-medium inline-flex items-center gap-2"><FileText className="h-4 w-4" />{file.name}</div>
                    <Badge variant="secondary" className="rounded-full">{detectType(file.name)}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Auto-extracted keywords:</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {keywords.map((k) => (
                      <Badge key={k} variant="outline" className="inline-flex items-center gap-1 rounded-full"><Tag className="h-3 w-3" />{k}</Badge>
                    ))}
                  </div>
                </div>
                <Button>Submit for Approval</Button>
              </div>
            ) : (
              <p className="text-muted-foreground">Upload a certificate to see detection results.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
