import { AppBar } from '../ui/AppBar';
import { byNewest, formatDateTime, formatMoney } from '../lib/format';
import { EvidenceItem } from './EvidenceItem';
import type { AppProps } from './types';
import { t } from '../i18n';

export function Bank({ c, visible, picking, onPick, onBack }: AppProps) {
  const { bank } = c.phone;
  const txns = bank.txns.filter((t) => visible.has(t.id)).sort(byNewest((t) => t.at));
  return (
    <>
      <AppBar title={bank.bankName} onBack={onBack} backLabel={t('nav.home')} />
      <div className="scroll">
        <div className="bank-card">
          <div className="bank">{bank.bankName}</div>
          <div className="bal">{formatMoney(bank.balance, c)}</div>
          <div className="acct">{bank.accountName}</div>
        </div>
        <div className="section-label">{t('bank.transactions')}</div>
        {txns.length === 0 && <p className="empty">{t('bank.empty')}</p>}
        {txns.map((t) => (
          <EvidenceItem key={t.id} id={t.id} picking={picking} onPick={onPick}>
            <div className="row">
              <div className="main">
                <div className="title">{t.counterparty}</div>
                <div className="sub">{formatDateTime(t.at, c)}{t.note ? ` · ${t.note}` : ''}</div>
              </div>
              <div className={t.amount < 0 ? 'amt-out' : 'amt-in'}>{t.amount > 0 ? '+' : ''}{formatMoney(t.amount, c)}</div>
            </div>
          </EvidenceItem>
        ))}
      </div>
    </>
  );
}
