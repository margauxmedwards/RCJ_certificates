import type { RenderSettingsUiRequest } from "@canva/intents/content";
import { Box, Text } from "@canva/app-ui-kit";

type SettingUiProps = Pick<
  RenderSettingsUiRequest,
  "updatePublishSettings" | "registerOnSettingsUiContextChange"
>;

export function SettingUi({
  updatePublishSettings,
  registerOnSettingsUiContextChange,
}: SettingUiProps) {
  return (
    <Box padding="2u">
      <Text>Configure your publishing settings here.</Text>
    </Box>
  );
}
