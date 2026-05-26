import type { RenderPreviewUiRequest } from "@canva/intents/content";
import { Box, Text } from "@canva/app-ui-kit";
import { useEffect, useState } from "react";

type PreviewUiProps = Pick<RenderPreviewUiRequest, "registerOnPreviewChange">;

export function PreviewUi({ registerOnPreviewChange }: PreviewUiProps) {
  const [previewUrl, setPreviewUrl] = useState<string | undefined>();

  useEffect(() => {
    registerOnPreviewChange((preview) => {
      if (preview.outputMedia.length > 0) {
        setPreviewUrl(preview.outputMedia[0].url);
      }
    });
  }, [registerOnPreviewChange]);

  return (
    <Box padding="2u">
      {previewUrl ? (
        <img src={previewUrl} alt="Preview" style={{ maxWidth: "100%" }} />
      ) : (
        <Text>No preview available.</Text>
      )}
    </Box>
  );
}
