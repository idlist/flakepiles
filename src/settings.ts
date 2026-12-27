import { App, PluginSettingTab, Setting, type SettingDefinitionItem } from 'obsidian'
import { m } from './i18n'
import type FlakepilesPlugin from './main'

export interface FlakepilePluginSettings {
  enableCommands: boolean
  useFontSize: boolean
  fontSize: number
}

export function createPluginSettings(): FlakepilePluginSettings {
  return {
    enableCommands: false,
    useFontSize: false,
    fontSize: 16,
  }
}

export class FlakepileSettingTab extends PluginSettingTab {
  plugin: FlakepilesPlugin

  constructor(app: App, plugin: FlakepilesPlugin) {
    super(app, plugin)
    this.plugin = plugin
  }

  getSettingDefinitions(): SettingDefinitionItem[] {
    return [
      {
        name: m.settingsEnableCommands(),
        desc: m.settingsDescEnableCommands(),
        control: {
          type: 'toggle',
          key: 'enableCommands',
        },
      },
      {
        name: m.settingsUseAnotherFontSize(),
        desc: m.settingsDescUseAnotherFontSize(),
        control: {
          type: 'toggle',
          key: 'useFontSize',
        },
      },
      {
        name: m.settingsFontSize(),
        desc: m.settingsDescFontSize(),
        control: {
          type: 'slider',
          key: 'fontSize',
          min: 10,
          max: 24,
          step: 1,
          defaultValue: 16,
          disabled: () => !this.plugin.settings.useFontSize,
        },
      },
      {
        type: 'group',
        heading: m.settingsAdvanced(),
        items: [
          {
            name: m.settingsClearUnusedCache(),
            desc: m.settingsDescClearUnusedCache(),
            render: (settings: Setting) => {
              settings.addButton((button) => {
                button
                  .setButtonText(m.settingsClear())
                  .onClick(() => {
                    void this.plugin.clearUnusedCache()
                  })
              })
            },
          },
          {
            name: m.settingsClearAllCache(),
            desc: m.settingsDescClearAllCache(),
            render: (settings: Setting) => {
              settings.addButton((button) => {
                button
                  .setButtonText(m.settingsClear())
                  .onClick(() => {
                    void this.plugin.clearAllCache()
                  })
              })
            },
          },
        ],
      },
    ]
  }

  async setControlValue<T extends keyof FlakepilePluginSettings>(
    key: T,
    value: FlakepilePluginSettings[T],
  ) {
    await super.setControlValue(key, value)

    if (key === 'useFontSize' || key === 'fontSize') {
      this.plugin.updateCustomFontSize()
    }
  }
}
