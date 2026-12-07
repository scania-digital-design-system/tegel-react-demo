import { useContext, useRef, useState } from 'react';
import { TdsButton, TdsSidePanel } from '@scania/tegel-react';
import { UserContext } from '../../MainLayout';

const SidePanelAside = () => {
  const sidePanelRef = useRef<HTMLTdsSidePanelElement>(null);
  const userContext = useContext(UserContext);
  const [bottomPosition, setBottomPosition] = useState(
    Math.max(window.innerHeight - 408, userContext?.isBannerOpen ? 488 : 404),
  );

  window.addEventListener('resize', () =>
    setBottomPosition(Math.max(window.innerHeight - 408, userContext?.isBannerOpen ? 488 : 404)),
  );
  return (
    <section className="tds-u-flex tds-u-flex-dir-col tds-u-gap2">
      <h2 className="tds-headline-02">Side Panel: Aside</h2>
      <p>
        An aside side panel sits alongside the page without an overlay. It can be collapsed while
        keeping the page visible.
      </p>
      <div>
        <TdsButton
          text="Open aside side panel"
          size="md"
          onClick={() => sidePanelRef.current?.openSidePanel()}
        />
      </div>
      <TdsSidePanel
        ref={sidePanelRef}
        dialog={false}
        top={userContext?.isBannerOpen ? 148 : 64}
        bottom={bottomPosition}
        header="Aside side panel"
        subheader="Page context"
      >
        <div slot="content">
          <p>This panel is displayed as an aside alongside the page.</p>
        </div>
      </TdsSidePanel>
    </section>
  );
};

export default SidePanelAside;
