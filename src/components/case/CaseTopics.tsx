/* Tópicos MQTT con que se comunican los tres portátiles de la demostración. */
import type { CaseTopic } from '../../types/ProjectCase';

export default function CaseTopics({ topics }: { topics: CaseTopic[] }) {
  return (
    <div className="cs-topics">
      <h3 className="cs-subhead">Flujo de información: tópicos MQTT de la demostración</h3>
      <p className="cs-topics__lead">
        PC 1 corre el PLC emulado y el gemelo NX; PC 2, la celda robotizada; PC 3, el SCADA y el MES. Todo pasa por el broker HiveMQ.
      </p>
      <div className="cs-topics__scroll">
        <table className="cs-topics__table">
          <thead>
            <tr>
              <th scope="col">Tópico</th>
              <th scope="col">Publica</th>
              <th scope="col">Recibe</th>
              <th scope="col">Contenido</th>
            </tr>
          </thead>
          <tbody>
            {topics.map(t => (
              <tr key={t.topic}>
                <th scope="row"><code>{t.topic}</code></th>
                <td>{t.from}</td>
                <td>{t.to}</td>
                <td>{t.content}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
