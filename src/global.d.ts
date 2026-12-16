type PendoMetadataValue = string | number | boolean | string[] | undefined;

interface PendoIdentity {
  visitor: { id: string; [key: string]: PendoMetadataValue };
  account?: { id: string; [key: string]: PendoMetadataValue };
}

interface PendoInitializeOptions extends PendoIdentity {
  buildId?: string;
}

interface Pendo {
  initialize: (options: PendoInitializeOptions) => void;
  identify: (identity: PendoIdentity) => void;
  // Not stubbed by the install snippet, so it's only defined once the agent has loaded.
  clearSession?: () => void;
}

declare const pendo: Pendo;
