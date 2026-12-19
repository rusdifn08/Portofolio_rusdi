import {
  mockState,
  MOCK_WO_CATALOG,
  type GistexEnv,
} from './mockData';

let originalFetch: typeof window.fetch | null = null;
let installCount = 0;

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function parseBody(init?: RequestInit): Record<string, any> {
  if (!init?.body) return {};
  if (typeof init.body === 'string') {
    try {
      return JSON.parse(init.body);
    } catch {
      return {};
    }
  }
  return {};
}

async function handleMockRequest(urlStr: string, init?: RequestInit): Promise<Response | null> {
  const url = new URL(urlStr, window.location.origin);
  const path = url.pathname;
  const method = (init?.method || 'GET').toUpperCase();
  const body = parseBody(init);

  // Skip real static assets /Vite modules
  if (
    path.startsWith('/assets/') ||
    path.startsWith('/projects/') ||
    path.startsWith('/src/') ||
    path.startsWith('/node_modules/') ||
    path.endsWith('.svg') ||
    path.endsWith('.webp') ||
    path.endsWith('.png') ||
    path.endsWith('.jpg') ||
    path.endsWith('.mp3')
  ) {
    return null;
  }

  // Health & Environment
  if (path === '/health' || path.startsWith('/api/health/')) {
    return jsonResponse({
      status: 'ok',
      success: true,
      environment: mockState.environment,
      database: 'connected (demo)',
      mysql: 'connected (demo)',
      mqtt: 'online (demo)',
      timestamp: new Date().toISOString(),
    });
  }

  if (path === '/api/config/environment') {
    return jsonResponse({
      success: true,
      environment: mockState.environment,
      branch: mockState.environment,
    });
  }

  // Supervisor, Shift & Target Data
  if (path === '/api/supervisor-data') {
    const env = (url.searchParams.get('environment') as GistexEnv) || mockState.environment;
    if (method === 'POST') {
      const lineId = String(body.lineId || body.line || '1');
      if (body.supervisor) {
        mockState.supervisors[env][lineId] = String(body.supervisor);
      }
      if (body.startTime) {
        mockState.startTimes[lineId] = String(body.startTime);
      }
      if (typeof body.target === 'number') {
        mockState.targets[env][lineId] = body.target;
      }
      return jsonResponse({ success: true, message: 'Supervisor updated (demo)' });
    }
    return jsonResponse({
      success: true,
      data: {
        supervisors: mockState.supervisors[env] || mockState.supervisors.CLN,
        startTimes: mockState.startTimes,
        targets: mockState.targets[env] || mockState.targets.CLN,
      },
    });
  }

  if (path === '/api/shift-data') {
    const env = (url.searchParams.get('environment') as GistexEnv) || mockState.environment;
    if (method === 'POST') {
      const lineId = String(body.lineId || body.line || '1');
      const shift = body.shift === 'night' ? 'night' : 'day';
      mockState.shifts[env][lineId] = shift;
      return jsonResponse({ success: true, shift });
    }
    return jsonResponse({
      success: true,
      data: mockState.shifts[env] || mockState.shifts.CLN,
      shifts: mockState.shifts[env] || mockState.shifts.CLN,
    });
  }

  if (path === '/api/target-data') {
    const env = (url.searchParams.get('environment') as GistexEnv) || mockState.environment;
    return jsonResponse({
      success: true,
      data: {
        targets: mockState.targets[env] || mockState.targets.CLN,
      },
    });
  }

  // Auth & User Endpoints
  if (path === '/api/auth/login' || path === '/login' || path === '/user') {
    const nik = url.searchParams.get('nik') || body.nik || '11111111';
    return jsonResponse({
      success: true,
      user: {
        nik,
        nama: 'RUSDI FADLI NURYUDA',
        bagian: 'ROBOTIC',
        jabatan: 'SYSTEM ARCHITECT',
        role: 'admin',
        rfid_user: '11111111',
        line: '1',
      },
      token: 'demo-jwt-token-gistex-2026',
    });
  }

  if (path === '/inputUser') {
    return jsonResponse({
      success: true,
      message: 'Registrasi user berhasil (mode demo)',
    });
  }

  if (path === '/api/auth/logout') {
    return jsonResponse({ success: true });
  }

  if (path === '/api/auth/session') {
    return jsonResponse({ success: true, valid: true });
  }

  // Active & Scanning Users
  if (path === '/api/active-users') {
    const line = url.searchParams.get('line');
    const demoUsers = [
      { nik: '11111111', name: 'RUSDI FADLI NURYUDA', bagian: 'ROBOTIC', line: line || '1', loginTime: new Date().toISOString() },
      { nik: '11020045', name: 'SITI AMINAH', bagian: 'QC', line: line || '2', loginTime: new Date().toISOString() },
    ];
    return jsonResponse({
      success: true,
      data: line ? demoUsers[0] : demoUsers,
    });
  }

  if (path === '/api/scanning-users') {
    const table = url.searchParams.get('table');
    const user = {
      nik: '11111111',
      name: 'RUSDI FADLI NURYUDA',
      line: table || '1',
      scanStartTime: new Date().toISOString(),
    };
    return jsonResponse({
      success: true,
      data: table ? user : [user],
    });
  }

  // WIRA & Dashboard Endpoints
  if (path === '/wira' || path === '/report/wira') {
    const lineParam = url.searchParams.get('line') || undefined;
    return jsonResponse(mockState.getWiraResponse(lineParam));
  }

  if (path === '/wira/detail') {
    const status = url.searchParams.get('status') || 'GOOD';
    const lineId = url.searchParams.get('line') || '1';
    return jsonResponse(mockState.getWiraDetail(status, lineId));
  }

  if (path === '/monitoring/line' || path === '/tracking/line') {
    const lineParam = url.searchParams.get('line') || undefined;
    return jsonResponse(mockState.getMonitoringLine(lineParam));
  }

  // Work Orders
  if (
    path === '/wo/production_branch' ||
    path === '/wo/branch' ||
    path === '/api/prod-sch/get-wo-breakdown'
  ) {
    return jsonResponse({
      success: true,
      data: MOCK_WO_CATALOG,
      count: MOCK_WO_CATALOG.length,
    });
  }

  // Garment / Tracking / Register
  if (path === '/tracking/rfid_garment' || path === '/tracking/join' || path === '/garment') {
    if (method === 'POST' && path === '/garment') {
      const rfid = String(body.rfid_garment || body.rfid || `001355${Math.floor(1000 + Math.random() * 8999)}`);
      mockState.garments.unshift({
        id: Date.now(),
        id_garment: Date.now(),
        rfid_garment: rfid,
        wo: body.wo || '186808',
        style: body.style || '1128733',
        buyer: body.buyer || 'HEXAPOLE COMPANY LIMITED',
        item: body.item || "STORM CRUISER JACKET M'S",
        color: body.color || 'BK',
        size: body.size || 'L',
        line: String(body.line || '1'),
        bagian: 'OPERATOR',
        last_status: 'OUTPUT_SEWING',
        nama: 'RUSDI FADLI NURYUDA',
        rfid_user: '11111111',
        timestamp: new Date().toISOString(),
        updated: new Date().toISOString(),
        isDone: 'progress',
        isMove: 'yes',
        reworkCount: 0,
        rejectCount: 0,
      });
      return jsonResponse({ success: true, message: `RFID ${rfid} terdaftar!` });
    }

    return jsonResponse({
      success: true,
      count: mockState.garments.length,
      data: mockState.garments,
    });
  }

  if (path === '/tracking' || path === '/tracking/check') {
    const rfid = url.searchParams.get('rfid_garment') || '';
    return jsonResponse(mockState.getTrackingByRfid(rfid));
  }

  if (path === '/garment/update') {
    const rfid = String(body.rfid_garment || url.searchParams.get('rfid_garment') || '0013553117');
    const detail = mockState.getTrackingByRfid(rfid);
    if (body.wo || body.style || body.size || body.color) {
      const idx = mockState.garments.findIndex((g) => g.rfid_garment === rfid);
      if (idx >= 0) {
        mockState.garments[idx] = {
          ...mockState.garments[idx],
          wo: body.wo || mockState.garments[idx].wo,
          style: body.style || mockState.garments[idx].style,
          buyer: body.buyer || mockState.garments[idx].buyer,
          item: body.item || mockState.garments[idx].item,
          color: body.color || mockState.garments[idx].color,
          size: body.size || mockState.garments[idx].size,
        };
      }
      return jsonResponse({ success: true, message: `Data garment ${rfid} diperbarui`, data: mockState.garments[idx] });
    }
    return jsonResponse({
      success: true,
      data: detail.garment_detail,
      garment: detail.garment_detail,
    });
  }

  if (path === '/inputRFID') {
    const rfid = String(body.rfid_garment || body.rfid || '');
    return jsonResponse({
      success: true,
      message: `Scan RFID ${rfid || 'berhasil'} tercatat (Demo)`,
      data: mockState.garments[0],
    });
  }

  if (path === '/scrap') {
    return jsonResponse({ success: true, message: 'Garment berhasil di-scrap (Demo)' });
  }

  // Card status endpoints
  if (path === '/card' || path === '/card/progress' || path === '/card/done' || path === '/card/waiting') {
    const cardList = MOCK_WO_CATALOG.slice(0, 6).map((w, i) => ({
      wo: w.wo_no,
      style: w.style,
      buyer: w.buyer,
      item: w.product_name,
      color: w.color,
      size: w.size,
      total: 120 + i * 24,
      done: 88 + i * 15,
      progress: 32 + i * 9,
      waiting: 14 + i * 3,
      line: String((i % 5) + 1),
    }));
    return jsonResponse({ success: true, data: cardList });
  }

  // Finishing & Dryroom / Folding / Reject Room
  if (path === '/finishing') {
    return jsonResponse({
      success: true,
      dryroom: mockState.dryroomCounts,
      folding: mockState.foldingCounts,
      reject_room: mockState.rejectCounts,
    });
  }

  if (path === '/garment/dryroom/in') {
    mockState.dryroomCounts.checkin += 1;
    mockState.dryroomCounts.waiting = Math.max(0, mockState.dryroomCounts.waiting - 1);
    return jsonResponse({
      success: true,
      rfid_garment: url.searchParams.get('rfid_garment') || '0013543154',
      status: 'IN_DRYROOM',
      message: 'Success IN Dryroom',
      wo: '186808',
      style: '1128733',
      buyer: 'HEXAPOLE COMPANY LIMITED',
      item: "STORM CRUISER JACKET M'S",
      color: 'BK',
      size: 'L',
      nama_operator: 'RUSDI FADLI NURYUDA',
      nik_operator: '11111111',
      timestamp: new Date().toISOString(),
    });
  }

  if (path === '/garment/dryroom/out') {
    mockState.dryroomCounts.checkout += 1;
    return jsonResponse({
      success: true,
      rfid_garment: url.searchParams.get('rfid_garment') || '0013543154',
      status: 'OUT_DRYROOM',
      message: 'Success OUT Dryroom',
      wo: '186808',
      style: '1128733',
      buyer: 'HEXAPOLE COMPANY LIMITED',
      item: "STORM CRUISER JACKET M'S",
      color: 'BK',
      size: 'L',
      nama_operator: 'RUSDI FADLI NURYUDA',
      nik_operator: '11111111',
      timestamp: new Date().toISOString(),
    });
  }

  if (path === '/garment/folding/in') {
    mockState.foldingCounts.checkin += 1;
    return jsonResponse({
      success: true,
      rfid_garment: url.searchParams.get('rfid_garment') || '0006821896',
      status: 'IN_FOLDING',
      message: 'Success IN Folding',
      wo: '186396',
      style: '1128734',
      buyer: 'MONTBELL CO., LTD.',
      item: 'RAIN DANCER SHELL JACKET',
      color: 'BL',
      size: 'XL',
      timestamp: new Date().toISOString(),
    });
  }

  if (path === '/garment/folding/out') {
    mockState.foldingCounts.checkout += 1;
    return jsonResponse({
      success: true,
      rfid_garment: url.searchParams.get('rfid_garment') || '0006821896',
      status: 'OUT_FOLDING',
      message: 'Success OUT Folding (Shipment)',
      wo: '186396',
      style: '1128734',
      buyer: 'MONTBELL CO., LTD.',
      item: 'RAIN DANCER SHELL JACKET',
      color: 'BL',
      size: 'XL',
      timestamp: new Date().toISOString(),
    });
  }

  if (path === '/garment/reject/in') {
    mockState.rejectCounts.checkin += 1;
    return jsonResponse({
      success: true,
      status: 'IN_REJECT',
      message: 'Success Check In Reject Room',
      timestamp: new Date().toISOString(),
    });
  }

  if (path === '/garment/reject/out') {
    mockState.rejectCounts.checkout += 1;
    return jsonResponse({
      success: true,
      status: 'OUT_REJECT',
      message: 'Success Check Out Reject Room',
      timestamp: new Date().toISOString(),
    });
  }

  if (path === '/garment/reject/scrap') {
    mockState.rejectCounts.reject_mati += 1;
    return jsonResponse({
      success: true,
      status: 'REJECT_MATI',
      message: 'Garment dicatat sebagai Reject Mati',
      timestamp: new Date().toISOString(),
    });
  }

  if (path === '/api/dryroom/hourly') {
    return jsonResponse(mockState.getDryroomHourly(url.searchParams.get('date') || undefined));
  }

  if (path === '/api/folding/hourly') {
    return jsonResponse(mockState.getFoldingHourly(url.searchParams.get('date') || undefined));
  }

  if (path === '/api/folding/count') {
    return jsonResponse(mockState.getFoldingCount(url.searchParams.get('date') || undefined));
  }

  if (path === '/api/folding/detail') {
    return jsonResponse(
      mockState.getFoldingDetail(
        url.searchParams.get('table') || '1',
        url.searchParams.get('date') || undefined
      )
    );
  }

  if (
    path === '/api/scanning/dryroom/operator' ||
    path === '/api/scanning/dryroom/operator/' ||
    path === '/api/scanning-dryroom-operator'
  ) {
    return jsonResponse({
      success: true,
      checkin: {
        nama_operator: 'RUSDI FADLI NURYUDA',
        nik_operator: '11111111',
        updatedAt: new Date().toISOString(),
        last_scan: {
          rfid: '0013543154',
          wo: '186808',
          item: "STORM CRUISER JACKET M'S",
          buyer: 'HEXAPOLE COMPANY LIMITED',
          style: '1128733',
          color: 'BK',
          size: 'L',
          status: 'IN_DRYROOM',
          message: 'Success IN Dryroom',
          updatedAt: new Date().toISOString(),
        },
      },
      checkout: {
        nama_operator: 'RUSDI FADLI NURYUDA',
        nik_operator: '11111111',
        updatedAt: new Date().toISOString(),
        last_scan: {
          rfid: '0013550012',
          wo: '186396',
          item: 'RAIN DANCER SHELL JACKET',
          buyer: 'MONTBELL CO., LTD.',
          style: '1128734',
          color: 'BL',
          size: 'M',
          status: 'OUT_DRYROOM',
          message: 'Success OUT Dryroom',
          updatedAt: new Date().toISOString(),
        },
      },
    });
  }

  // Tracking Time & Cycle Time endpoints
  if (
    path === '/cycletime' ||
    path === '/line' ||
    path === '/rework' ||
    path === '/qc-pqc' ||
    path === '/pqc-rework' ||
    path === '/pqc-indryroom' ||
    path === '/indryroom-outdryroom' ||
    path === '/outdryroom-infolding' ||
    path === '/infolding-outfolding' ||
    path === '/last-status'
  ) {
    return jsonResponse(mockState.getCycleTimeRows());
  }

  // MQTT Polling Endpoints (silent no-event healthy response)
  if (path === '/api/mqtt-login-success') {
    return jsonResponse({
      success: true,
      event: null,
      eventFail: null,
      ledStatus: { qc: 'online', pqc: 'online' },
    });
  }

  if (path === '/api/mqtt-status-online') {
    return jsonResponse({ success: true, online: true });
  }

  if (path === '/api/mqtt-info') {
    return jsonResponse({ success: true, event: null });
  }

  // Fallback for any unhandled internal API endpoint
  return jsonResponse({ success: true, data: [] });
}

export function installGistexMockFetch(): () => void {
  installCount += 1;
  if (!originalFetch) {
    originalFetch = window.fetch.bind(window);
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      const urlStr = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
      const handled = await handleMockRequest(urlStr, init);
      if (handled) {
        return handled;
      }
      return originalFetch!(input, init);
    };
  }

  return () => {
    installCount = Math.max(0, installCount - 1);
    if (installCount === 0 && originalFetch) {
      window.fetch = originalFetch;
      originalFetch = null;
    }
  };
}
