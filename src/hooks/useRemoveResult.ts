import { useState } from 'react';
import { Alert } from 'react-native';

import { useClock } from '@/contexts/ClockContext';
import { usePalpites } from '@/contexts/PalpitesContext';
import { eveOf } from '@/services/demoClock';
import { GrandPrix } from '@/types';
import { confirmAction } from '@/utils/confirm';
import { success, warning } from '@/utils/helpers';

/**
 * Remove o resultado oficial de um GP (com confirmação). Os pontos saem do ranking.
 * No modo demonstração a data volta para a véspera do GP, reabrindo os palpites.
 */
export function useRemoveResult(gp: GrandPrix | undefined, onRemoved?: () => void) {
  const { removeResult } = usePalpites();
  const { demoDate, setDemoDate } = useClock();
  const [removing, setRemoving] = useState(false);

  async function remove(target: GrandPrix) {
    try {
      setRemoving(true);
      await removeResult(target.round);
      if (demoDate) await setDemoDate(eveOf(target));
      success();
      onRemoved?.();
    } catch (e) {
      warning();
      Alert.alert('Remover resultado', e instanceof Error ? e.message : 'Não foi possível remover.');
    } finally {
      setRemoving(false);
    }
  }

  function confirmRemove() {
    if (!gp) return;
    const target = gp;
    const reopen = demoDate ? ' A data simulada volta para a véspera do GP e os palpites reabrem.' : '';
    confirmAction('Remover resultado', `Os pontos deste GP serão removidos do ranking.${reopen}`, 'Remover', () =>
      remove(target),
    );
  }

  return { confirmRemove, removing };
}
