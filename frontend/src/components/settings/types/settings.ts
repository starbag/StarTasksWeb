export type SelectOption = {
  label: string;
  value: string;
};

export type BaseSettingProps = {
  settingName: string;
  description?: string;
  disabled?: boolean;
};

export type BooleanSettingProps = BaseSettingProps & {
  value: boolean;
  onChange: (value: boolean) => void;
};

export type SelectSettingProps = BaseSettingProps & {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
};

export type InputSettingProps = BaseSettingProps & {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
};

export type ActionSettingProps = BaseSettingProps & {
  actionLabel: string;
  onAction: () => void;
};