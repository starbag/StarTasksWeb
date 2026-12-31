import type { SelectSettingProps } from "../types/settings";

export default function SelectControl(props: SelectSettingProps) {
  return (
    <div class="flex flex-col gap-1">
      <label class="text-sm font-medium text-foreground">
        {props.settingName}
      </label>

      {props.description && (
        <p class="text-sm text-muted">
          {props.description}
        </p>
      )}

      <select
        value={props.value}
        disabled={props.disabled}
        onChange={(event) =>
          props.onChange(event.currentTarget.value)
        }
        class="min-w-32 rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-focus focus:ring-2 focus:ring-focus/20 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {props.options.map((option) => (
          <option value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}