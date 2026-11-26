'use client';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useJournalFile } from './use-journal-file';

interface Candidate {
  rank: number;
  ticker: string;
  name: string;
  reference_close: number;
  expected_return: number;
  realized_return: number | null;
}
interface Horizon {
  days: number;
  exit_date: string;
  top20_expected_return: number;
  candidates: Candidate[];
}
interface Estimate {
  signal_date: string;
  entry_date: string;
  created_at: string;
  ranked_count: number;
  model_version: string;
  source_note: string;
  coverage_note: string;
  card_url?: string;
  horizons: Horizon[];
}

export function useResearchEstimates() {
  return useJournalFile<{records: Estimate[]}>('./research-estimates.json');
}

function dateText(date: string) {
  return date.replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3');
}
function stampText(date: string) {
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(new Date(date));
}
function percent(value: number) {
  return (value > 0 ? '+' : '') + (value * 100).toFixed(5) + '%';
}

export function ResearchLink() {
  const { data } = useResearchEstimates();
  const recent = data?.records[0];
  return (
    <a href="#daily" className="tm-strip estimate-link">
      <div>
        <strong>每日预测</strong>
        <span>{recent ? `跨源研究估算 · ${dateText(recent.signal_date)} 收盘 · ${dateText(recent.entry_date)} 开盘入场` : '查看三期限排名与历史记录'}</span>
      </div>
      <ArrowUpRight aria-hidden="true" size={18} />
    </a>
  );
}

function HorizonRanking({ horizon, active }: { horizon: Horizon; active: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const rows = expanded ? horizon.candidates : horizon.candidates.slice(0, 5);
  return (
    <section className={'er-horizon' + (active ? '' : ' is-mobile-hidden')} aria-label={`T+${horizon.days} 研究估算`} id={`estimate-h-${horizon.days}`}>
      <header>
        <h2>T+{horizon.days}</h2>
        <span>{dateText(horizon.exit_date)} 收盘退出</span>
      </header>
      <div className="estimate-mean">
        <span>前 20 等权预期毛收益</span>
        <strong className={horizon.top20_expected_return >= 0 ? 'tm-pos' : 'tm-neg'}>{percent(horizon.top20_expected_return)}</strong>
      </div>
      <table className="estimate-table">
        <caption className="tm-sr">T+{horizon.days} 名次、证券、信号日收盘参考价和预期毛收益</caption>
        <thead><tr><th scope="col">名次</th><th scope="col">证券</th><th scope="col">收盘价 / 元</th><th scope="col">预期毛收益</th></tr></thead>
        <tbody>{rows.map(row => (
          <tr key={row.ticker}>
            <td>{row.rank}</td><th scope="row">{row.name}<small>{row.ticker}</small></th>
            <td>{row.reference_close.toFixed(2)}</td><td className={row.expected_return >= 0 ? 'tm-pos' : 'tm-neg'}>{percent(row.expected_return)}</td>
          </tr>
        ))}</tbody>
      </table>
      <button type="button" className="er-more" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? '收起，仅看前 5 名' : '展开前 20 名'}
      </button>
    </section>
  );
}

export function ResearchEstimates({ feed }: { feed: ReturnType<typeof useResearchEstimates> }) {
  const [picked, setPicked] = useState('');
  const [tab, setTab] = useState(1);
  const records = feed.data?.records ?? [];
  const record = records.find(row => row.created_at === picked) ?? records[0];
  return (
    <section className="er-journal estimate-journal" aria-label="跨源研究估算" data-testid="research-estimates">
      <div className="er-heading">
        <div><h1>全 A 股 · 跨源研究估算</h1><p>以入场日开盘至指定退出日收盘的复权价格估算毛收益，未扣费用和滑点。三个期限分别排名。</p></div>
        {record && <label className="er-pick-history">生成时间
          <select aria-label="研究估算生成时间（北京时间）" value={record.created_at} onChange={event => setPicked(event.target.value)}>
            {records.map(r => <option key={r.created_at} value={r.created_at}>{stampText(r.created_at)} 北京时间</option>)}
          </select>
        </label>}
      </div>
      {!record && <output className="er-state" aria-live="polite">
        {feed.state === 'loading' ? '正在读取研究估算…' : feed.state === 'error' ? '研究估算暂时无法读取。' : '暂无已发布的研究估算。'}
        {feed.state === 'error' && <button type="button" className="er-retry" onClick={feed.reload}>重新读取</button>}
      </output>}
      {record && <>
        <dl className="er-dates">
          <div><dt>收盘信号 S</dt><dd>{dateText(record.signal_date)}</dd></div>
          <div><dt>开盘入场 T</dt><dd>{dateText(record.entry_date)}</dd></div>
          <div><dt>参与排名</dt><dd>{record.ranked_count} 只</dd></div>
          <div><dt>实际收益</dt><dd>尚未核定</dd></div>
        </dl>
        <details className="er-notes"><summary>复权因子采用跨源估算 · 来源与缺口</summary>
          <p>{record.source_note}</p><p>{record.coverage_note}</p><p>冻结模型 {record.model_version}</p>
        </details>
        {record.card_url && <a className="tm-link" href={record.card_url} download>下载三期限前五排名图片</a>}
        <div className="er-tabs" role="group" aria-label="估算期限">
          {record.horizons.map(h => <button key={h.days} type="button" aria-pressed={tab === h.days} aria-controls={`estimate-h-${h.days}`} onClick={() => setTab(h.days)}>T+{h.days} 卖出</button>)}
        </div>
        <div className="er-horizons">
          {record.horizons.map(h => <HorizonRanking key={`${record.created_at}-${h.days}`} horizon={h} active={tab === h.days} />)}
        </div>
      </>}
    </section>
  );
}
