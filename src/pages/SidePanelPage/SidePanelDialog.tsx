import { useRef } from 'react';
import { TdsButton, TdsSidePanel } from '@scania/tegel-react';

const SidePanelDialog = () => {
  const sidePanelRef = useRef<HTMLTdsSidePanelElement>(null);

  return (
    <section className="tds-u-flex tds-u-flex-dir-col tds-u-gap2">
      <h2 className="tds-headline-02">Side Panel: Dialog</h2>
      <p>
        A dialog side panel opens over the page with an overlay. Use it for focused tasks or
        additional information while keeping the current page in context.
      </p>
      <div>
        <TdsButton
          text="Open dialog side panel"
          size="md"
          onClick={() => sidePanelRef.current?.openSidePanel()}
        />
      </div>
      <TdsSidePanel
        ref={sidePanelRef}
        dialog
        header="Dialog side panel"
        subheader="Additional information"
      >
        <div slot="content">
          <p>This panel is displayed as a dialog over the page.</p>
          <TdsButton
            text="Close panel"
            size="md"
            onClick={() => sidePanelRef.current?.closeSidePanel()}
          />
        </div>
      </TdsSidePanel>
    </section>
  );
};

export default SidePanelDialog;
