import { ComparisonRow } from '../types';

type ComparisonRowProps = {
  comparison: ComparisonRow[];
};

const ComparisonTable = ({ comparison }: ComparisonRowProps) => {
    return (
        <div className="next-comparison-table-row">
            <table>
                <thead>
                    <tr>
                        <th>Feature</th>
                        <th>Saiste</th>
                        <th>Xero</th>
                        <th>Quickbooks</th>
                    </tr>
                </thead>
                <tbody>
                    {comparison.map((row, index) => (
                        <tr key={index}>
                            <td>{row.feature}</td>
                            <td>{row.Sage && <img alt="" src={`https://www.sage.com/en-ie/-/media/images/sagedotcom/master/icons/check%20marks/tick-brilliant-green.png?la=en-gb&amp;hash=96FB450E541C241F1EEE29D5D0F14257`} style={{height: "14px", width: "16px"}}/>}</td>
                            <td>{row.Xero && <img alt="" src={`https://www.sage.com/en-ie/-/media/images/sagedotcom/master/icons/check%20marks/tick-brilliant-green.png?la=en-gb&amp;hash=96FB450E541C241F1EEE29D5D0F14257`} style={{height: "14px", width: "16px"}}/>}</td>
                            <td>{row.Quickbooks && <img alt="" src={`https://www.sage.com/en-ie/-/media/images/sagedotcom/master/icons/check%20marks/tick-brilliant-green.png?la=en-gb&amp;hash=96FB450E541C241F1EEE29D5D0F14257`} style={{height: "14px", width: "16px"}}/>}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ComparisonTable;