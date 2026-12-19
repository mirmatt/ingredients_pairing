import { AppHeader } from '@/components/app-header'
import { DesktopExplorer } from '@/components/desktop-explorer'
import { MobileExplorer } from '@/components/mobile-explorer'
import { WelcomeScreen } from '@/components/welcome-screen'
import { CUISINES } from '@/data'
import { useIsDesktop } from '@/hooks/use-media-query'
import { usePairingExplorer } from '@/hooks/use-pairing-explorer'

/**
 * The app fills the viewport: the header stays on top
 * and each area below scrolls on its own, so controls never scroll out of reach.
 */
export default function App() {
  const explorer = usePairingExplorer()
  const isDesktop = useIsDesktop()
  const { cuisine } = explorer

  return (
    <div className="flex h-svh flex-col bg-background text-foreground">
      <AppHeader cuisines={CUISINES} selectedCuisineId={cuisine?.id} onSelectCuisine={explorer.selectCuisine} />

      {!cuisine && <WelcomeScreen cuisines={CUISINES} onSelectCuisine={explorer.selectCuisine} />}
      {cuisine && isDesktop && <DesktopExplorer explorer={explorer} />}
      {cuisine && !isDesktop && <MobileExplorer explorer={explorer} />}
    </div>
  )
}
