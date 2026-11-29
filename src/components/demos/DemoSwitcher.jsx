import { PrTrackerDemo } from './PrTrackerDemo'
import { SteelTraceDemo } from './SteelTraceDemo'
import { TransportBidDemo } from './TransportBidDemo'
import { LineNotifyDemo } from './LineNotifyDemo'
import { MaintenanceDemo } from './MaintenanceDemo'
import { WmsScanDemo } from './WmsScanDemo'
import { StoreReqDemo } from './StoreReqDemo'
import { LeaveOtDemo } from './LeaveOtDemo'
import { InstallDemo } from './InstallDemo'
import { ExportDocsDemo } from './ExportDocsDemo'

// Interactive re-creations of former-employer screens, keyed by project.demoKey
export const demoMap = {
  'pr-tracker': PrTrackerDemo,
  'steel-trace': SteelTraceDemo,
  'transport-bid': TransportBidDemo,
  'line-notify': LineNotifyDemo,
  'maint-repair': MaintenanceDemo,
  'wms-scan': WmsScanDemo,
  'store-req': StoreReqDemo,
  'leave-ot': LeaveOtDemo,
  'field-install': InstallDemo,
  'export-docs': ExportDocsDemo,
}

export function DemoSwitcher({ demoKey }) {
  const Demo = demoMap[demoKey]
  return Demo ? <Demo /> : null
}
