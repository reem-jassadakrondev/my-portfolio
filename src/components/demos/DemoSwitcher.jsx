import { PrTrackerDemo } from './PrTrackerDemo'
import { SteelTraceDemo } from './SteelTraceDemo'
import { TransportBidDemo } from './TransportBidDemo'
import { LineNotifyDemo } from './LineNotifyDemo'

// Interactive re-creations of former-employer screens, keyed by project.demoKey
export const demoMap = {
  'pr-tracker': PrTrackerDemo,
  'steel-trace': SteelTraceDemo,
  'transport-bid': TransportBidDemo,
  'line-notify': LineNotifyDemo,
}

export function DemoSwitcher({ demoKey }) {
  const Demo = demoMap[demoKey]
  return Demo ? <Demo /> : null
}
