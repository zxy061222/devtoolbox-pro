"use client";

import { useCallback } from "react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { useTool } from "@/hooks/use-tool";
import { decodeJwt } from "@/lib/tools/jwt";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function JwtDecoder() {
  const tool = useTool({ toolId: "jwt-decoder" });

  const process = useCallback(() => {
    if (!tool.input.trim()) return;
    tool.setError(null);
    const result = decodeJwt(tool.input);
    if (result.error) {
      tool.setError(result.error);
      tool.setOutput("");
      return;
    }
    tool.setOutput(JSON.stringify({ header: result.header, payload: result.payload }, null, 2));
    tool.trackUsage();
  }, [tool]);

  const result = tool.input.trim() ? decodeJwt(tool.input) : null;

  return (
    <ToolLayout
      title="JWT Decoder"
      description="Decode and inspect JWT header, payload, and signature."
      inputPlaceholder="Paste your JWT token here (eyJhbGci...)"
      inputValue={tool.input}
      onInputChange={tool.setInput}
      outputValue={tool.output}
      error={tool.error}
      dailyUsage={tool.dailyUsage}
      isLimited={tool.isLimited}
      onProcess={process}
      onCopy={tool.copyOutput}
      onDownload={tool.downloadOutput}
      onClear={tool.clear}
      outputRender={
        result && !result.error ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant={result.isExpired ? "destructive" : "default"}>
                {result.isExpired ? "Expired" : "Valid"}
              </Badge>
              {result.expiresAt && (
                <span className="text-xs text-muted-foreground">
                  Expires: {result.expiresAt.toLocaleString()}
                </span>
              )}
              {result.issuedAt && (
                <span className="text-xs text-muted-foreground">
                  Issued: {result.issuedAt.toLocaleString()}
                </span>
              )}
            </div>
            <Card>
              <CardHeader className="py-2 px-3">
                <CardTitle className="text-xs font-mono">Header</CardTitle>
              </CardHeader>
              <CardContent className="py-2 px-3">
                <pre className="text-xs whitespace-pre-wrap">
                  {JSON.stringify(result.header, null, 2)}
                </pre>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="py-2 px-3">
                <CardTitle className="text-xs font-mono">Payload</CardTitle>
              </CardHeader>
              <CardContent className="py-2 px-3">
                <pre className="text-xs whitespace-pre-wrap">
                  {JSON.stringify(result.payload, null, 2)}
                </pre>
              </CardContent>
            </Card>
          </div>
        ) : undefined
      }
    />
  );
}