import { useState } from 'react';
import '../styles/settings.css';

export function Settings() {
  const [alerts, setAlerts] = useState(true);
  const [name, setName] = useState('Northgate Marina');
  const save = () => fetch('/api/settings', { method: 'POST', body: JSON.stringify({ name, alerts }) });

  return (
    <div className="settings">
      <span className="eyebrow">✨ WORKSPACE</span>
      <h1 className="settings-title">Settings</h1>
      <p className="settings-sub">Manage your settings and preferences in one powerful place.</p>
      <div className="card">
        <div className="card-inner">
          <div className="icon-chip">⚙️</div>
          <h3>General</h3>
          <p>Configure your general settings.</p>
          <input placeholder="Marina name" value={name} onChange={(e) => setName(e.target.value)} />
          <button className="primary" onClick={save}>Save changes</button>
        </div>
      </div>
      <div className="card">
        <div className="card-inner">
          <div className="icon-chip">🔔</div>
          <h3>Notifications</h3>
          <p>Configure your notification settings.</p>
          <div className={alerts ? 'toggle on' : 'toggle'} onClick={() => setAlerts(!alerts)} />
          <button className="primary" onClick={save}>Save changes</button>
        </div>
      </div>
      <div className="card">
        <div className="card-inner">
          <div className="icon-chip">🗑️</div>
          <h3>Danger zone</h3>
          <p>Delete this marina.</p>
          <button className="primary" onClick={() => fetch('/api/marina', { method: 'DELETE' })}>Delete</button>
        </div>
      </div>
    </div>
  );
}
