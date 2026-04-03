import { type PageLayoutSidePanelPage } from '@/side-panel/pages/page-layout/types/PageLayoutSidePanelPage';
import { SidePanelPages } from 'mybotia-shared/types';
import { assertUnreachable } from 'mybotia-shared/utils';
import {
  IconAppWindow,
  IconChartPie,
  IconFrame,
  IconList,
  IconTable,
} from 'mybotia-ui/display';

export const getPageLayoutIcon = (page: PageLayoutSidePanelPage) => {
  switch (page) {
    case SidePanelPages.PageLayoutWidgetTypeSelect:
      return IconAppWindow;
    case SidePanelPages.PageLayoutGraphTypeSelect:
      return IconChartPie;
    case SidePanelPages.PageLayoutIframeSettings:
      return IconFrame;
    case SidePanelPages.PageLayoutTabSettings:
      return IconAppWindow;
    case SidePanelPages.PageLayoutFieldsSettings:
      return IconList;
    case SidePanelPages.PageLayoutFieldSettings:
      return IconList;
    case SidePanelPages.PageLayoutRecordTableSettings:
      return IconTable;
    default:
      assertUnreachable(page);
  }
};
