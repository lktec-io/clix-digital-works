import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiAlertCircle } from 'react-icons/fi';
import AdminLayout from '../AdminLayout';
import { API } from '../../../config/api';
import { useApi } from '../../../hooks/useCrm';
import '../../../styles/stationery.css';

/**
 * Target of every printed QR label: /admin/stationery/scan/CLIX-ST-000001.
 * The route sits behind AdminGuard, so an unauthenticated scan is sent to the
 * login page and brought back here afterwards. The asset ID is resolved by the
 * server (behind the admin JWT), then replaced by the asset's detail page.
 */
export default function AdminStationeryScan() {
  const { code = '' } = useParams();
  const navigate = useNavigate();
  const clean = code.trim().toUpperCase();
  const valid = /^CLIX-ST-\d{6,}$/.test(clean);
  const { data, error } = useApi(valid ? `${API.stationeryScan}/${encodeURIComponent(clean)}` : null);

  useEffect(() => {
    if (data?.data?.id) navigate(`/admin/stationery/${data.data.id}?scanned=1`, { replace: true });
  }, [data, navigate]);

  const failed = !valid || error;
  return (
    <AdminLayout title="Scan asset">
      <Link to="/admin/stationery" className="crm-back"><FiArrowLeft size={14} aria-hidden="true" /> Stationery Assets</Link>
      <div className="crm-panel stn-scan">
        {failed ? (
          <div className="crm-state crm-state-error" role="alert">
            <FiAlertCircle size={18} />
            <p>
              {!valid
                ? `“${code}” is not a Clix asset ID.`
                : error.status === 404
                  ? `No asset is registered as ${clean}. It may have been deleted.`
                  : 'Could not look up this asset. Please try again.'}
            </p>
            <Link to="/admin/stationery" className="crm-btn crm-btn-ghost crm-btn-sm">Open the asset list</Link>
          </div>
        ) : (
          <p className="crm-state" role="status">Opening <span className="stn-code">{clean}</span>…</p>
        )}
      </div>
    </AdminLayout>
  );
}
