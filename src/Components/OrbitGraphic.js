import { useState } from 'react';
import { profile } from '../portfolioData';
import './OrbitGraphic.css';

export default function OrbitGraphic() {
    const [paused, setPaused] = useState(false);

    return (
        <div className={paused ? 'motion-art is-paused' : 'motion-art'}>
            <div aria-hidden="true">
                <div className="motion-grid" />
                <div className="orbit orbit-outer"><i /><i /></div>
                <div className="orbit orbit-middle"><i /></div>
                <div className="orbit orbit-inner"><i /></div>
                <div className="motion-core">{profile.initials}</div>
            </div>
            <button className="motion-toggle" type="button" onClick={() => setPaused(value => !value)}>
                {paused ? 'Play motion' : 'Pause motion'}
            </button>
        </div>
    );
}
