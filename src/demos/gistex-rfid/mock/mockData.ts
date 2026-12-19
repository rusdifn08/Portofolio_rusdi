export type GistexEnv = 'CLN' | 'MJL' | 'MJL2';

export interface MockGarment {
  id: number;
  id_garment: number;
  rfid_garment: string;
  wo: string;
  style: string;
  buyer: string;
  item: string;
  color: string;
  size: string;
  line: string;
  bagian: string;
  last_status: string;
  nama: string;
  rfid_user: string;
  timestamp: string;
  updated: string;
  isDone: string;
  isMove: string;
  reworkCount: number;
  rejectCount: number;
}

export interface MockWO {
  id: number;
  wo_no: string;
  start_date: string;
  finish_date: string;
  style: string;
  buyer: string;
  product_name: string;
  color: string;
  size: string;
  qty: string;
  branch: string;
  line: string;
}

const todayStr = () => new Date().toISOString().split('T')[0];

const isoHoursAgo = (hoursAgo: number, mins = 0) => {
  const d = new Date();
  d.setHours(d.getHours() - hoursAgo, mins, 0, 0);
  return d.toISOString();
};

const isoAtHourToday = (hour: number, mins = 12) => {
  const d = new Date();
  d.setHours(hour, mins, 15, 0);
  return d.toISOString();
};

export const MOCK_WO_CATALOG: MockWO[] = [
  { id: 26745, wo_no: '186808', start_date: '2026-01-09', finish_date: '2026-12-30', style: '1128733', buyer: 'HEXAPOLE COMPANY LIMITED', product_name: "STORM CRUISER JACKET M'S", color: 'BK', size: 'S', qty: '894.00', branch: 'MJ1', line: 'L1' },
  { id: 26746, wo_no: '186808', start_date: '2026-01-09', finish_date: '2026-12-30', style: '1128733', buyer: 'HEXAPOLE COMPANY LIMITED', product_name: "STORM CRUISER JACKET M'S", color: 'BK', size: 'M', qty: '1240.00', branch: 'MJ1', line: 'L1' },
  { id: 26747, wo_no: '186808', start_date: '2026-01-09', finish_date: '2026-12-30', style: '1128733', buyer: 'HEXAPOLE COMPANY LIMITED', product_name: "STORM CRUISER JACKET M'S", color: 'BL', size: 'L', qty: '980.00', branch: 'CLN', line: 'L1' },
  { id: 26748, wo_no: '186396', start_date: '2026-01-12', finish_date: '2026-12-30', style: '1128734', buyer: 'MONTBELL CO., LTD.', product_name: 'RAIN DANCER SHELL JACKET', color: 'NV', size: 'M', qty: '760.00', branch: 'CLN', line: 'L2' },
  { id: 26749, wo_no: '186396', start_date: '2026-01-12', finish_date: '2026-12-30', style: '1128734', buyer: 'MONTBELL CO., LTD.', product_name: 'RAIN DANCER SHELL JACKET', color: 'BL', size: 'XL', qty: '540.00', branch: 'CLN', line: 'L2' },
  { id: 26750, wo_no: '187104', start_date: '2026-02-01', finish_date: '2026-12-30', style: 'NF-9902', buyer: 'THE NORTH FACE', product_name: 'APEX BIONIC SOFTSHELL', color: 'BK', size: 'L', qty: '1120.00', branch: 'CLN', line: 'L3' },
  { id: 26751, wo_no: '187250', start_date: '2026-02-10', finish_date: '2026-12-30', style: 'AD-4410', buyer: 'ADIDAS AG', product_name: 'TERREX RAIN.RDY PARKA', color: 'OL', size: 'M', qty: '1350.00', branch: 'CLN', line: 'L4' },
  { id: 26752, wo_no: '187412', start_date: '2026-02-18', finish_date: '2026-12-30', style: 'BG-7721', buyer: 'BERGANS OF NORWAY', product_name: 'NORDMARKA 3L SHELL', color: 'RD', size: 'S', qty: '680.00', branch: 'CLN', line: 'L5' },
  { id: 26753, wo_no: '187588', start_date: '2026-03-01', finish_date: '2026-12-30', style: 'RW-3105', buyer: 'RED WINGS CORP', product_name: 'THERMAL UTILITY JACKET', color: 'BK', size: 'XL', qty: '910.00', branch: 'MJ2', line: 'L6' },
];

export const MOCK_BRANCH_SUPERVISORS: Record<GistexEnv, Record<string, string>> = {
  CLN: {
    '0': 'Rusdi',
    '1': 'RISMAN',
    '2': 'ROIS',
    '3': 'IIM',
    '4': 'FITRI',
    '5': 'SUMI',
  },
  MJL: {
    '111': 'Rusdi',
    '1': 'DATI&SUSI',
    '2': 'DALENA',
    '3': 'DEDE ROSIAH',
    '4': 'RINA',
    '5': 'HAWA',
    '6': 'IYAH',
    '7': 'YANTI',
    '8': 'ANI',
    '9': 'DEWI',
    '10': 'DALENA',
    '11': 'TATAN',
    '12': 'SITI',
    '13': 'DEDE WINDY',
    '14': 'TINI',
    '15': 'LINA',
    '16': 'WIDIA',
    '21': 'DUDUNG',
  },
  MJL2: {
    '112': 'Rusdi',
    '1': 'NENG JUNENGSIH',
    '2': 'IMAS SUMINAR',
    '3': 'ROSMIATI',
    '4': 'EKA MUSTIKA',
    '5': 'ELI ERNAWATI',
    '6': 'ENO KARMI',
    '7': 'DINI AGUSTINA',
    '8': 'NINING SRI WAHYUNI',
    '9': 'NENG DIAH RODIAH',
  },
};

export const MOCK_BRANCH_SHIFTS: Record<GistexEnv, Record<string, 'day' | 'night'>> = {
  CLN: { '0': 'day', '1': 'day', '2': 'day', '3': 'day', '4': 'day', '5': 'day' },
  MJL: {
    '111': 'day', '1': 'day', '2': 'day', '3': 'day', '4': 'day',
    '5': 'night', '6': 'night', '7': 'day', '8': 'night', '9': 'night',
    '10': 'day', '11': 'night', '12': 'day', '13': 'night', '14': 'night',
    '15': 'night', '16': 'day', '21': 'day',
  },
  MJL2: {
    '112': 'day', '1': 'day', '2': 'day', '3': 'day', '4': 'day',
    '5': 'night', '6': 'day', '7': 'day', '8': 'night', '9': 'day',
  },
};

export const MOCK_BRANCH_TARGETS: Record<GistexEnv, Record<string, number>> = {
  CLN: { '0': 2500, '1': 520, '2': 480, '3': 500, '4': 510, '5': 490 },
  MJL: {
    '111': 7200, '1': 460, '2': 440, '3': 450, '4': 420,
    '5': 430, '6': 410, '7': 400, '8': 390, '9': 410,
    '10': 450, '11': 470, '12': 460, '13': 440, '14': 430,
    '15': 420, '16': 410, '21': 450,
  },
  MJL2: {
    '112': 4200, '1': 480, '2': 470, '3': 460, '4': 450,
    '5': 440, '6': 460, '7': 480, '8': 470, '9': 490,
  },
};

export const MOCK_START_TIMES: Record<string, string> = {
  '0': '07:30', '1': '07:30', '2': '07:30', '3': '07:30', '4': '07:30', '5': '07:30',
  '6': '07:30', '7': '07:30', '8': '07:30', '9': '07:30', '10': '07:30', '11': '07:30',
  '12': '07:30', '13': '07:30', '14': '07:30', '15': '07:30', '16': '07:30', '21': '07:30',
  '111': '07:30', '112': '07:30',
};

const LINE_MAP: Record<GistexEnv, string[]> = {
  CLN: ['1', '2', '3', '4', '5'],
  MJL: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '21'],
  MJL2: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
};

const STATUSES_CYCLE = [
  'GOOD', 'GOOD', 'GOOD', 'GOOD',
  'OUTPUT_SEWING', 'OUTPUT_SEWING',
  'REWORK',
  'PQC_GOOD', 'PQC_GOOD',
  'IN_DRYROOM', 'OUT_DRYROOM',
  'IN_FOLDING', 'OUT_FOLDING',
  'REJECT',
];

const BAGIAN_MAP: Record<string, string> = {
  GOOD: 'QC',
  OUTPUT_SEWING: 'OPERATOR',
  REWORK: 'QC',
  REJECT: 'REJECT_ROOM',
  PQC_GOOD: 'PQC',
  PQC_REWORK: 'PQC',
  IN_DRYROOM: 'DRYROOM',
  OUT_DRYROOM: 'DRYROOM',
  IN_FOLDING: 'FOLDING',
  OUT_FOLDING: 'FOLDING',
  SHIPMENT: 'FOLDING',
};

function createInitialGarments(): MockGarment[] {
  const presets: MockGarment[] = [
    {
      id: 1001,
      id_garment: 5001,
      rfid_garment: '0013553117',
      wo: '186808',
      style: '1128733',
      buyer: 'HEXAPOLE COMPANY LIMITED',
      item: "STORM CRUISER JACKET M'S",
      color: 'BK',
      size: 'L',
      line: '1',
      bagian: 'QC',
      last_status: 'GOOD',
      nama: 'RUSDI FADLI NURYUDA',
      rfid_user: '11111111',
      timestamp: isoAtHourToday(9, 14),
      updated: isoAtHourToday(9, 14),
      isDone: 'done',
      isMove: 'yes',
      reworkCount: 0,
      rejectCount: 0,
    },
    {
      id: 1002,
      id_garment: 5002,
      rfid_garment: '0006821896',
      wo: '186396',
      style: '1128734',
      buyer: 'MONTBELL CO., LTD.',
      item: 'RAIN DANCER SHELL JACKET',
      color: 'BL',
      size: 'XXL',
      line: '2',
      bagian: 'FOLDING',
      last_status: 'OUT_FOLDING',
      nama: 'SITI AMINAH',
      rfid_user: '11020045',
      timestamp: isoAtHourToday(11, 28),
      updated: isoAtHourToday(11, 28),
      isDone: 'done',
      isMove: 'yes',
      reworkCount: 0,
      rejectCount: 0,
    },
    {
      id: 1003,
      id_garment: 5003,
      rfid_garment: '0013543154',
      wo: '187104',
      style: 'NF-9902',
      buyer: 'THE NORTH FACE',
      item: 'APEX BIONIC SOFTSHELL',
      color: 'NV',
      size: 'M',
      line: '3',
      bagian: 'DRYROOM',
      last_status: 'IN_DRYROOM',
      nama: 'RUSDI FADLI NURYUDA',
      rfid_user: '11111111',
      timestamp: isoAtHourToday(10, 42),
      updated: isoAtHourToday(10, 42),
      isDone: 'progress',
      isMove: 'yes',
      reworkCount: 1,
      rejectCount: 0,
    },
  ];

  const names = ['RUSDI FADLI', 'RISMAN', 'SITI AMINAH', 'DEDE WINDY', 'ROIS', 'FITRI', 'TATAN', 'LINA'];
  for (let i = 1; i <= 117; i++) {
    const woObj = MOCK_WO_CATALOG[i % MOCK_WO_CATALOG.length];
    const lineNum = String((i % 16) + 1);
    const status = STATUSES_CYCLE[i % STATUSES_CYCLE.length];
    const hour = 7 + (i % 9);
    const mins = (i * 7) % 59;
    const rfid = `001355${String(i).padStart(4, '0')}`;
    presets.push({
      id: 1003 + i,
      id_garment: 5003 + i,
      rfid_garment: rfid,
      wo: woObj.wo_no,
      style: woObj.style,
      buyer: woObj.buyer,
      item: woObj.product_name,
      color: woObj.color,
      size: woObj.size,
      line: lineNum,
      bagian: BAGIAN_MAP[status] || 'QC',
      last_status: status,
      nama: names[i % names.length],
      rfid_user: `1100${String(10 + (i % 25))}`,
      timestamp: isoAtHourToday(hour, mins),
      updated: isoAtHourToday(hour, mins),
      isDone: status === 'GOOD' || status === 'OUT_FOLDING' ? 'done' : 'progress',
      isMove: 'yes',
      reworkCount: status === 'REWORK' ? (i % 3) + 1 : i % 5 === 0 ? 1 : 0,
      rejectCount: status === 'REJECT' ? 1 : 0,
    });
  }
  return presets;
}

class GistexMockState {
  environment: GistexEnv = 'CLN';
  garments: MockGarment[] = createInitialGarments();
  supervisors: Record<GistexEnv, Record<string, string>> = JSON.parse(
    JSON.stringify(MOCK_BRANCH_SUPERVISORS)
  );
  shifts: Record<GistexEnv, Record<string, 'day' | 'night'>> = JSON.parse(
    JSON.stringify(MOCK_BRANCH_SHIFTS)
  );
  targets: Record<GistexEnv, Record<string, number>> = JSON.parse(
    JSON.stringify(MOCK_BRANCH_TARGETS)
  );
  startTimes: Record<string, string> = { ...MOCK_START_TIMES };

  dryroomCounts = { waiting: 48, checkin: 126, checkout: 112 };
  foldingCounts = { waiting: 39, checkin: 144, checkout: 132 };
  rejectCounts = { waiting: 11, checkin: 24, checkout: 18, reject_mati: 7 };

  getLines(): string[] {
    return LINE_MAP[this.environment] || LINE_MAP.CLN;
  }

  getWiraRows(lineFilter?: string) {
    const lines = this.getLines();
    const envFactor = this.environment === 'CLN' ? 1.0 : this.environment === 'MJL' ? 1.15 : 0.92;

    const allRows = lines.map((line, idx) => {
      const woObj = MOCK_WO_CATALOG[idx % MOCK_WO_CATALOG.length];
      const baseOutput = Math.round((310 + ((idx * 37) % 140)) * envFactor);
      const good = Math.round(baseOutput * 0.86);
      const rework = Math.round(baseOutput * 0.06);
      const reject = Math.max(2, Math.round(baseOutput * 0.02));
      const wira = Math.max(4, baseOutput - good - rework - reject);
      const pqcGood = Math.round(good * 0.94);
      const pqcRework = Math.max(2, Math.round(rework * 0.55));
      const pqcReject = Math.max(1, Math.round(reject * 0.5));
      const pqcWira = Math.max(2, good - pqcGood);
      const balance = baseOutput - good;

      return {
        line,
        Line: line,
        WO: woObj.wo_no,
        wo: woObj.wo_no,
        Style: woObj.style,
        style: woObj.style,
        Item: woObj.product_name,
        item: woObj.product_name,
        Buyer: woObj.buyer,
        buyer: woObj.buyer,
        'Output Sewing': String(baseOutput),
        output_sewing: baseOutput,
        Good: String(good),
        good,
        'PQC Good': String(pqcGood),
        pqc_good: pqcGood,
        Rework: String(rework),
        rework,
        'PQC Rework': String(pqcRework),
        pqc_rework: pqcRework,
        Reject: reject,
        reject,
        WIRA: wira,
        wira,
        'PQC Reject': pqcReject,
        pqc_reject: pqcReject,
        'PQC WIRA': pqcWira,
        pqc_wira: pqcWira,
        Balance: String(balance),
        balance,
        shift: this.shifts[this.environment][line] || 'day',
        supervisor: this.supervisors[this.environment][line] || 'Rusdi',
        target: this.targets[this.environment][line] || 480,
      };
    });

    if (lineFilter) {
      const clean = lineFilter.replace(/[^\d]/g, '') || lineFilter;
      return allRows.filter((r) => r.line === clean);
    }
    return allRows;
  }

  getWiraResponse(lineFilter?: string) {
    return {
      success: true,
      environment: this.environment,
      data: this.getWiraRows(lineFilter),
      timestamp: new Date().toISOString(),
    };
  }

  getWiraDetail(status: string, lineId: string) {
    const cleanLine = lineId.replace(/[^\d]/g, '') || '1';
    const matching = this.garments.filter((g) => g.line === cleanLine);
    const pool = matching.length > 0 ? matching : this.garments.slice(0, 18);

    const upper = status.toUpperCase();
    const raw = pool
      .filter((g) => {
        if (upper.includes('OUTPUT')) return true;
        if (upper.includes('REJECT')) return g.last_status === 'REJECT' || g.id % 9 === 0;
        if (upper.includes('REWORK')) return g.last_status === 'REWORK' || g.reworkCount > 0;
        if (upper.includes('WIRA')) return g.last_status === 'OUTPUT_SEWING' || g.id % 5 === 0;
        return g.last_status === 'GOOD' || g.last_status === 'PQC_GOOD';
      })
      .map((g, idx) => ({
        ...g,
        line: cleanLine,
        last_status: upper.includes('OUTPUT') ? 'OUTPUT_SEWING' : upper,
        timestamp: isoAtHourToday(7 + (idx % 9), (idx * 11) % 58),
      }));

    if (upper.includes('OUTPUT')) {
      return {
        status: 'success',
        data: {
          summary_per_jam: [
            {
              line: cleanLine,
              jam_06: 12,
              jam_07: 38,
              jam_08: 46,
              jam_09: 52,
              jam_10: 49,
              jam_11: 44,
              jam_12: 28,
              jam_13: 54,
              jam_14: 58,
              jam_15: 47,
              jam_16: 35,
              jam_17: 18,
              jam_18: 0,
              jam_19: 0,
              jam_20: 0,
              jam_21: 0,
              jam_22: 0,
            },
          ],
          raw_data: raw,
        },
        count: raw.length,
      };
    }

    return {
      status: 'success',
      success: true,
      data: raw,
      count: raw.length,
    };
  }

  getMonitoringLine(lineFilter?: string) {
    const rows = this.getWiraRows(lineFilter);
    return {
      success: true,
      environment: this.environment,
      data: rows.map((r) => ({
        line: r.line,
        wo: r.WO,
        style: r.Style,
        item: r.Item,
        buyer: r.Buyer,
        qty_order: r.target * 3,
        output_sewing: r.output_sewing,
        good: r.good,
        rework: r.rework,
        reject: r.reject,
        wira: r.wira,
        dryroom_waiting: Math.max(4, Math.round(r.good * 0.08)),
        dryroom_checkin: Math.round(r.good * 0.45),
        dryroom_checkout: Math.round(r.good * 0.41),
        folding_waiting: Math.max(3, Math.round(r.good * 0.07)),
        folding_checkin: Math.round(r.good * 0.42),
        folding_checkout: Math.round(r.good * 0.39),
        reject_waiting: Math.max(1, Math.round(r.reject * 0.4)),
        reject_checkin: Math.max(2, r.reject),
        reject_checkout: Math.max(1, Math.round(r.reject * 0.7)),
        reject_mati: Math.max(0, Math.round(r.reject * 0.25)),
      })),
    };
  }

  getDryroomHourly(date?: string) {
    const hours = ['07:30', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
    const mult = this.environment === 'CLN' ? 1 : this.environment === 'MJL' ? 1.25 : 0.9;
    return {
      success: true,
      date: date || todayStr(),
      data: hours.map((hour, i) => ({
        hour,
        checkIn: Math.round((34 + ((i * 13) % 38)) * mult),
        checkOut: Math.round((28 + ((i * 11) % 35)) * mult),
      })),
    };
  }

  getFoldingHourly(date?: string) {
    const hours = ['07:30', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
    return {
      success: true,
      date: date || todayStr(),
      data: hours.map((hour, i) => ({
        hour,
        table1: 12 + ((i * 3) % 14),
        table2: 14 + ((i * 5) % 12),
        table3: 10 + ((i * 4) % 15),
        table4: 11 + ((i * 6) % 11),
        table5: 13 + ((i * 2) % 10),
        table6: 9 + ((i * 7) % 13),
        table7: 15 + ((i * 3) % 9),
        table8: 8 + ((i * 5) % 12),
      })),
    };
  }

  getFoldingCount(date?: string) {
    return {
      success: true,
      date: date || todayStr(),
      data: {
        '1': 64,
        '2': 72,
        '3': 58,
        '4': 61,
        '5': 55,
        '6': 49,
        '7': 68,
        '8': 52,
      },
    };
  }

  getFoldingDetail(table: string, date?: string) {
    const tNum = Number(table || 1);
    const items = this.garments.slice(0, 12).map((g, idx) => ({
      id: 9000 + idx + tNum * 100,
      rfid: g.rfid_garment,
      wo: g.wo,
      style: g.style,
      item: g.item,
      buyer: g.buyer,
      color: g.color,
      size: g.size,
      status: 'Shipment',
      timestamp: isoAtHourToday(8 + (idx % 8), (idx * 9) % 55),
      line: String(tNum),
      nik_operator: `0${tNum}`,
      is_done: 'done',
    }));
    return {
      success: true,
      date: date || todayStr(),
      table: String(tNum),
      data: items,
      count: items.length,
    };
  }

  getCycleTimeRows() {
    return {
      status: 'success',
      count: 42,
      data: this.garments.slice(0, 42).map((g, idx) => {
        const outQc = 180 + (idx * 23) % 420;
        const qcPqc = 240 + (idx * 31) % 600;
        const dryIn = 320 + (idx * 41) % 720;
        const dryOut = 900 + (idx * 53) % 1400;
        const foldIn = 210 + (idx * 19) % 480;
        const foldOut = 280 + (idx * 29) % 540;
        return {
          ID: g.rfid_garment,
          STYLE: g.style,
          LINE: g.line,
          BUYER_WO: `${g.buyer} / ${g.wo}`,
          START_TIME: isoHoursAgo(6, idx % 55),
          DURATION_OUTPUT_QC: outQc,
          DURATION_QC_PQC: qcPqc,
          DRY_ROOM_IN: dryIn,
          DRY_ROOM_OUT: dryOut,
          FOLDING_IN: foldIn,
          FOLDING_OUT: foldOut,
          TOTAL_CYCLE_TIME: outQc + qcPqc + dryIn + dryOut + foldIn + foldOut,
          LAST_STATUS: g.last_status,
          LAST_EVENT_TIME: g.timestamp,
        };
      }),
    };
  }

  getTrackingByRfid(rfid: string) {
    const clean = rfid.trim();
    let found = this.garments.find(
      (g) => g.rfid_garment.toLowerCase() === clean.toLowerCase()
    );
    if (!found && clean) {
      found = {
        ...this.garments[0],
        rfid_garment: clean,
      };
    }
    if (!found) {
      return { success: false, message: 'RFID tidak ditemukan' };
    }

    const history = [
      {
        id: 5,
        rfid_garment: found.rfid_garment,
        wo: found.wo,
        style: found.style,
        buyer: found.buyer,
        item: found.item,
        color: found.color,
        size: found.size,
        line: found.line,
        bagian: found.bagian,
        last_status: found.last_status,
        nama: found.nama,
        timestamp: isoAtHourToday(13, 18),
      },
      {
        id: 4,
        rfid_garment: found.rfid_garment,
        wo: found.wo,
        style: found.style,
        buyer: found.buyer,
        item: found.item,
        color: found.color,
        size: found.size,
        line: found.line,
        bagian: 'DRYROOM',
        last_status: 'OUT_DRYROOM',
        nama: 'RUSDI FADLI NURYUDA',
        timestamp: isoAtHourToday(11, 45),
      },
      {
        id: 3,
        rfid_garment: found.rfid_garment,
        wo: found.wo,
        style: found.style,
        buyer: found.buyer,
        item: found.item,
        color: found.color,
        size: found.size,
        line: found.line,
        bagian: 'PQC',
        last_status: 'GOOD',
        nama: 'SITI AMINAH',
        timestamp: isoAtHourToday(10, 12),
      },
      {
        id: 2,
        rfid_garment: found.rfid_garment,
        wo: found.wo,
        style: found.style,
        buyer: found.buyer,
        item: found.item,
        color: found.color,
        size: found.size,
        line: found.line,
        bagian: 'QC',
        last_status: 'GOOD',
        nama: 'RISMAN',
        timestamp: isoAtHourToday(9, 24),
      },
      {
        id: 1,
        rfid_garment: found.rfid_garment,
        wo: found.wo,
        style: found.style,
        buyer: found.buyer,
        item: found.item,
        color: found.color,
        size: found.size,
        line: found.line,
        bagian: 'OPERATOR',
        last_status: 'OUTPUT_SEWING',
        nama: 'OPERATOR SEWING',
        timestamp: isoAtHourToday(8, 5),
      },
    ];

    return {
      success: true,
      message: `Found in ${found.bagian} (Line ${found.line}) - Status: ${found.last_status}`,
      garment_detail: found,
      garment: found,
      tracking_count: history.length,
      tracking_history: history,
    };
  }
}

export const mockState = new GistexMockState();

export function setMockBranch(env: GistexEnv): void {
  mockState.environment = env;
}

export function getMockBranch(): GistexEnv {
  return mockState.environment;
}
