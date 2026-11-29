import { ProcurementDashboard } from './ProcurementDashboard'
import { SteelworkProduction } from './SteelworkProduction'
import { FieldInstallation } from './FieldInstallation'
import { MessagingApproval } from './MessagingApproval'
import { TransportBidding } from './TransportBidding'
import { MockChrome, KPITile } from './MockChrome'
import { TableMock, tableMocks } from './TableMock'

function MockPlaceholder({ title = 'Mock UI', url = 'internal.app' }) {
  return (
    <MockChrome title={title} url={url} accent="#6E58FF">
      <div className="h-full flex flex-col items-center justify-center gap-3 text-center">
        <div className="grid grid-cols-3 gap-2 w-full max-w-sm">
          <KPITile label="STATUS" value="WIP" hint="mock in build" />
          <KPITile label="VISIBLE" value="100%" hint="zero leak" />
          <KPITile label="NDA" value="Safe" hint="synthetic only" />
        </div>
        <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-night-text-mute mt-2">
          Synthetic UI generating
        </p>
      </div>
    </MockChrome>
  )
}

const map = {
  procurement: ProcurementDashboard,
  steelwork: SteelworkProduction,
  'field-install': FieldInstallation,
  'line-approval': MessagingApproval,
  transport: TransportBidding,
}

export function MockSwitcher({ mockKey, animate = true }) {
  if (tableMocks[mockKey]) return <TableMock config={tableMocks[mockKey]} animate={animate} />
  const Component = map[mockKey]
  if (!Component) {
    return <MockPlaceholder title={mockKey || 'Coming soon'} />
  }
  return <Component animate={animate} />
}
