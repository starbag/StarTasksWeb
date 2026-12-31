import { createSignal } from "solid-js";

import SettingSection from "../components/settings/SettingSection";
import SettingGroup from "../components/settings/SettingGroup";
import SettingField from "../components/settings/SettingField";

import BooleanControl from "../components/settings/controls/BooleanControl";
import InputControl from "../components/settings/controls/InputControl";
import SelectControl from "../components/settings/controls/SelectControl";
import ActionControl from "../components/settings/controls/ActionControl";

import MainLayout from "../layouts/MainLayout";
import { useTheme } from "../contexts/ThemeContext";

export default function Settings() {
  // Account
  const [username, setUsername] = createSignal("sth");
  const [email, setEmail] = createSignal("sth@example.com");

  // Appearance
  const { theme, setTheme } = useTheme();
  const [animations, setAnimations] = createSignal(true);
  const [compactMode, setCompactMode] = createSignal(false);

  // Notifications
  const [emailNotifications, setEmailNotifications] = createSignal(true);
  const [taskReminders, setTaskReminders] = createSignal(true);
  const [reminderFrequency, setReminderFrequency] = createSignal("15");

  // Tasks
  const [defaultPriority, setDefaultPriority] = createSignal("medium");
  const [defaultView, setDefaultView] = createSignal("list");
  const [completedTasks, setCompletedTasks] = createSignal(true);

  return (
    <MainLayout>
      <SettingSection
        sectionName="Settings"
        description="Manage your account and customize your StarTasks experience."
      >
        {/* ACCOUNT */}
        <SettingGroup
          groupName="Account"
          description="Manage your personal information."
        >
          <SettingField settingName="Username">
            <InputControl
              value={username()}
              placeholder="Enter username"
              onChange={setUsername}
            />
          </SettingField>

          <SettingField settingName="Email address">
            <InputControl
              value={email()}
              placeholder="Enter email"
              onChange={setEmail}
            />
          </SettingField>

          <SettingField
            settingName="Change password"
            description="Update your account password."
          >
            <ActionControl
              actionLabel="Change"
              onAction={() => console.log("Change password")}
            />
          </SettingField>
        </SettingGroup>

        {/* APPEARANCE */}
        <SettingGroup
          groupName="Appearance"
          description="Customize the look and feel of StarTasks."
        >
          <SettingField
            settingName="Theme"
            description="Choose your preferred color theme."
          >
            <SelectControl
              value={theme()}
              options={[
                { label: "Miami", value: "miami" },
                { label: "Dark Steel", value: "dark-steel" },
                { label: "Bright Sun", value: "bright-sun" },
              ]}
              onChange={setTheme}
            />
          </SettingField>

          <SettingField
            settingName="Animations"
            description="Enable interface animations."
          >
            <BooleanControl
              value={animations()}
              onChange={setAnimations}
            />
          </SettingField>

          <SettingField
            settingName="Compact mode"
            description="Reduce spacing between interface elements."
          >
            <BooleanControl
              value={compactMode()}
              onChange={setCompactMode}
            />
          </SettingField>
        </SettingGroup>

        {/* NOTIFICATIONS */}
        <SettingGroup
          groupName="Notifications"
          description="Control how and when you receive notifications."
        >
          <SettingField
            settingName="Email notifications"
            description="Receive updates through email."
          >
            <BooleanControl
              value={emailNotifications()}
              onChange={setEmailNotifications}
            />
          </SettingField>

          <SettingField
            settingName="Task reminders"
            description="Receive reminders about upcoming deadlines."
          >
            <BooleanControl
              value={taskReminders()}
              onChange={setTaskReminders}
            />
          </SettingField>

          <SettingField
            settingName="Reminder frequency"
            description="How early should task reminders appear?"
          >
            <SelectControl
              value={reminderFrequency()}
              options={[
                { label: "5 minutes", value: "5" },
                { label: "15 minutes", value: "15" },
                { label: "30 minutes", value: "30" },
                { label: "1 hour", value: "60" },
                { label: "1 day", value: "1440" },
              ]}
              onChange={setReminderFrequency}
            />
          </SettingField>
        </SettingGroup>

        {/* TASKS */}
        <SettingGroup
          groupName="Tasks & Calendar"
          description="Configure your default task management preferences."
        >
          <SettingField
            settingName="Default priority"
            description="Priority assigned to newly created tasks."
          >
            <SelectControl
              value={defaultPriority()}
              options={[
                { label: "Low", value: "low" },
                { label: "Medium", value: "medium" },
                { label: "High", value: "high" },
                { label: "Urgent", value: "urgent" },
              ]}
              onChange={setDefaultPriority}
            />
          </SettingField>

          <SettingField
            settingName="Default task view"
            description="Choose how your tasks are displayed."
          >
            <SelectControl
              value={defaultView()}
              options={[
                { label: "List", value: "list" },
                { label: "Board", value: "board" },
                { label: "Calendar", value: "calendar" },
              ]}
              onChange={setDefaultView}
            />
          </SettingField>

          <SettingField
            settingName="Show completed tasks"
            description="Display completed tasks in your task list."
          >
            <BooleanControl
              value={completedTasks()}
              onChange={setCompletedTasks}
            />
          </SettingField>
        </SettingGroup>

        {/* DATA & STORAGE */}
        <SettingGroup
          groupName="Data & Storage"
          description="Manage your StarTasks data."
        >
          <SettingField
            settingName="Export data"
            description="Download a copy of your tasks and settings."
          >
            <ActionControl
              actionLabel="Export"
              onAction={() => console.log("Export data")}
            />
          </SettingField>

          <SettingField
            settingName="Delete account"
            description="Permanently delete your account and associated data."
          >
            <ActionControl
              actionLabel="Delete account"
              onAction={() => console.log("Delete account")}
            />
          </SettingField>
        </SettingGroup>
      </SettingSection>
    </MainLayout>
  );
}
