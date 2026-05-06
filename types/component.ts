import type { FC } from "react";

export type Category =
  | "Cards"
  | "Pills & Badges"
  | "Buttons"
  | "Inputs"
  | "Avatars"
  | "Stats"
  | "Misc";

export type EditorFieldType =
  | "text"
  | "textarea"
  | "color"
  | "slider"
  | "toggle"
  | "select"
  | "font"
  | "number"
  | "icon"
  | "shadow"
  | "align"
  | "weight";

export interface EditorField {
  key: string;
  label: string;
  type: EditorFieldType;
  group?: string;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  options?: string[];
  defaultValue: unknown;
  showIf?: (props: Record<string, unknown>) => boolean;
}

export interface ComponentMeta {
  id: string;
  name: string;
  category: Category;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component: FC<any>;
  defaultProps: Record<string, unknown>;
  editorConfig: EditorField[];
  tags: string[];
  thumbScale?: number;
}

export type CanvasBg =
  | "white"
  | "light"
  | "dark"
  | "black"
  | "gradient"
  | "transparent";
