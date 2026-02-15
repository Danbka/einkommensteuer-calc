import {type ReactElement, useState} from "react";
import {Form, Table} from "react-bootstrap";

// Rentenversicherung
const RV = 9.3; // ставка (делится между работником и компанией)
const RV_BBG = 7550; // ограничение в месяц для Rentenversicherung

// Krankenversicherung
const GKV = 7.3;
const GKV_EXTRA = 0.6;
const GKV_BBG = 5175;

// Pflegeversicherung
const PV = 2.3;
const PV_BBG = 5175;

// Arbeitslosenversicherung
const ALV = 1.3;
const ALV_BBG = 7550;

function getEinkommensteuer(zvE: number): number {
    const grundFreiBetrag: number = 12096;

    if (zvE <= grundFreiBetrag) {
        return 0;
    } else if (zvE <= 17443) {
        const y: number = (zvE - grundFreiBetrag) / 10000;

        return (932.30 * y + 1400) * y;
    } else if (zvE <= 68480) {
        const z: number = (zvE - 17443) / 10000;

        return (176.64 * z + 2397) * z + 1015.13;
    } else if (zvE <= 277825) {
        return 0.42 * zvE - 10911.92;
    } else {
        return 0.45 * zvE - 19246.67
    }
}

function SalaryCalc(): ReactElement {

    const [brutto, setBrutto] = useState(50000);
    const [steuerFrei, setSteuerFrei] = useState(0);

    const rentenVersicherung: number = (Math.min(brutto, RV_BBG * 12) * (RV / 100));
    const krankenVersicherung: number = (Math.min(brutto, GKV_BBG * 12) * (GKV / 100 + GKV_EXTRA / 100));
    const pflegeVersicherung: number = (Math.min(brutto, PV_BBG * 12) * (PV / 100));
    const arbeitslosenVersicherung: number = (Math.min(brutto, ALV_BBG * 12) * (ALV / 100));

    // налогооблагаемая база
    const zvE: number = brutto - rentenVersicherung - krankenVersicherung - pflegeVersicherung - arbeitslosenVersicherung - steuerFrei;

    const einkommensteuer: number = getEinkommensteuer(zvE);
    const lastEuroEinkommensteuer: number = getEinkommensteuer(zvE - 1.0);

    return <Table>
        <tr>
            <th>Brutto</th>
            <td>
                <Form.Control type="number" value={brutto} onChange={(e) => setBrutto(Number(e.target.value))} />
            </td>
        </tr>
        <tr>
            <th>Rentenversicherung</th>
            <td>
                <Form.Control type="number" value={rentenVersicherung.toFixed(2)} disabled={true} />
            </td>
        </tr>
        <tr>
            <th>Krankenversicherung</th>
            <td>
                <Form.Control type="number" value={krankenVersicherung.toFixed(2)} disabled={true} />
            </td>
        </tr>
        <tr>
            <th>Pflegeversicherung</th>
            <td>
                <Form.Control type="number" value={pflegeVersicherung.toFixed(2)} disabled={true} />
            </td>
        </tr>
        <tr>
            <th>Arbeitslosenversicherung</th>
            <td>
                <Form.Control type="number" value={arbeitslosenVersicherung.toFixed(2)} disabled={true} />
            </td>
        </tr>
        <tr>
            <th>Steuerfrei</th>
            <td>
                <Form.Control type="number" value={steuerFrei} onChange={(e) => setSteuerFrei(Number(e.target.value))} />
            </td>
        </tr>
        <tr>
            <th>zvE</th>
            <td>
                <Form.Control type="number" value={zvE.toFixed(2)} disabled={true} />
            </td>
        </tr>
        <tr>
            <th>Einkommen Steuer</th>
            <td>
                <Form.Control type="number" value={einkommensteuer.toFixed(2)} disabled={true} />
            </td>
        </tr>
        <tr>
            <th>Einkommen Steuer (%)</th>
            <td>
                <Form.Control type="number" value={(einkommensteuer / zvE * 100).toFixed(2)} disabled={true} />
            </td>
        </tr>
        <tr>
            <th>Last Euro Einkommen Steuer (%)</th>
            <td>
                <Form.Control type="number" value={((einkommensteuer - lastEuroEinkommensteuer) * 100).toFixed(2)} disabled={true} />
            </td>
        </tr>
    </Table>
}

export default SalaryCalc;
