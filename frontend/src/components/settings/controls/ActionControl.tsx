import type { ActionSettingProps } from "../types/settings";

export default function ActionControl(props: ActionSettingProps) {
  return (
    <div class="flex items-center justify-between gap-4">
      <div class="flex flex-col gap-1">
        <span class="text-sm font-medium text-foreground">
          {props.settingName}
        </span>

        {props.description && (
          <p class="text-sm text-muted">{props.description}</p>
        )}
      </div>

      <button
        type="button"
        disabled={props.disabled}
        onClick={props.onAction}
        class="shrink-0 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-50"
      >
        {props.actionLabel}
      </button>
    </div>
  );
}