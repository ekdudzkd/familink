import {useCallback, useState} from 'react';

import type {AppDialogRequest} from '../components/AppDialog';

export interface AppDialogController {
  close: () => void;
  // 표시할 팝업 내용. null이면 닫힌 상태다.
  request: AppDialogRequest | null;
  show: (request: AppDialogRequest) => void;
}

/**
 * 화면 안에서 공용 팝업(AppDialog)을 열고 닫는 상태를 관리한다.
 *
 * Context 대신 화면별 상태로 두는 이유는 화면마다 팝업이 하나면 충분하고,
 * 테스트에서 화면을 단독으로 렌더링할 때 Provider가 없어도 되기 때문이다.
 */
export function useAppDialog(): AppDialogController {
  const [request, setRequest] = useState<AppDialogRequest | null>(null);

  const show = useCallback((next: AppDialogRequest) => {
    setRequest(next);
  }, []);

  const close = useCallback(() => {
    setRequest(null);
  }, []);

  return {close, request, show};
}
