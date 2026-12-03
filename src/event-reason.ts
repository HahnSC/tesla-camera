export const ALL_REASON = 'all'

interface ReasonFilter {
  id: string
  label: string
}

const EXACT_LABEL: Record<string, string> = {
  user_interaction_voice: '语音保存',
  user_interaction_honk: '鸣笛保存',
  user_interaction_dashcam_panel_save: '面板保存',
  user_interaction_dashcam_icon_tapped: '图标保存',
  user_interaction_dashcam_launcher_action_tapped: '启动器保存',
  vehicle_auto_emergency_braking: '自动紧急制动',
  sentry_aware_object_detection: '哨兵检测物体',
}

export const REASON_FILTERS: ReasonFilter[] = [
  { id: ALL_REASON, label: '全部原因' },
  { id: 'user_interaction_voice', label: EXACT_LABEL.user_interaction_voice },
  { id: 'user_interaction_honk', label: EXACT_LABEL.user_interaction_honk },
  { id: 'user_interaction_dashcam_panel_save', label: EXACT_LABEL.user_interaction_dashcam_panel_save },
  { id: 'user_interaction_dashcam_icon_tapped', label: EXACT_LABEL.user_interaction_dashcam_icon_tapped },
  { id: 'user_interaction_dashcam_launcher_action_tapped', label: EXACT_LABEL.user_interaction_dashcam_launcher_action_tapped },
  { id: 'vehicle_auto_emergency_braking', label: EXACT_LABEL.vehicle_auto_emergency_braking },
  { id: 'sentry_aware_object_detection', label: EXACT_LABEL.sentry_aware_object_detection },
  { id: 'sentry_aware_accel', label: '哨兵加速度' },
  { id: 'user_interaction', label: '用户操作' },
  { id: 'sentry', label: '哨兵事件' },
  { id: 'other', label: '其他事件' },
]

export function reasonKey(reason?: string): string {
  if (!reason) return ''
  if (EXACT_LABEL[reason]) return reason
  if (reason.startsWith('sentry_aware_accel')) return 'sentry_aware_accel'
  if (reason.startsWith('user_interaction')) return 'user_interaction'
  if (reason.startsWith('sentry_aware') || reason.startsWith('sentry_')) return 'sentry'
  return 'other'
}

export function reasonLabel(reason?: string): string {
  const key = reasonKey(reason)
  return REASON_FILTERS.find(item => item.id === key)?.label ?? ''
}

export function reasonFilterLabel(id: string): string {
  return REASON_FILTERS.find(item => item.id === id)?.label ?? '全部原因'
}
