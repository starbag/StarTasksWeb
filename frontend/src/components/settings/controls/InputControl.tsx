import type { InputSettingProps } from "../types/settings";

export default function InputControl(props: InputSettingProps) {
  return (
    <div class="flex flex-col gap-2">
      <div class="flex flex-col gap-1">
        <label class="text-sm font-medium text-foreground">
          {props.settingName}
        </label>

        {props.description && (
          <p class="text-sm text-muted">{props.description}</p>
        )}
      </div>

      <input
        type="text"
        value={props.value}
        placeholder={props.placeholder}
        disabled={props.disabled}
        onInput={(event) =>
          props.onChange(event.currentTarget.value)
        }
        class="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-focus focus:ring-2 focus:ring-focus/20 disabled:cursor-not-allowed disabled:opacity-50"
      />
    </div>
  );
}