import { Plus } from 'lucide-react'
import {
  flagshipHonors,
  supportingActivities,
  trainingItems,
} from '../../data/achievements'
import { revealRef, revealStyle } from '../../hooks/useReveal'

export function Achievements() {
  return (
    <div id="achievements">
      <div className="visible-block honors-block">
        <h3 className="background-heading">Honors &amp; Achievements</h3>
        <ol className="events">
          {flagshipHonors.map((record, index) => (
            <li key={record.id} ref={revealRef} style={revealStyle(index * 55)}>
              <div className="event-meta">
                <p className="dates">{record.date}</p>
                <span className="record-kind">{record.kind}</span>
              </div>
              <div>
                <h4>{record.title}</h4>
                <p className="organizer">{record.organization}</p>
                <p>{record.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <details className="background-detail">
        <summary>
          Workshops &amp; Activities
          <Plus size={20} aria-hidden="true" className="more-icon" />
        </summary>
        <ol className="events">
          {supportingActivities.map(record => (
            <li key={record.id}>
              <div className="event-meta">
                <p className="dates">{record.date}</p>
                <span className="record-kind">{record.kind}</span>
              </div>
              <div>
                <h4>{record.title}</h4>
                <p className="organizer">{record.organization}</p>
                <p>{record.summary}</p>
                {record.subItems && (
                  <ul className="workshops-list">
                    {record.subItems.map(item => (
                      <li key={item.title}>
                        <span className="dates">{item.date}</span> {item.title}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </details>
      <details className="background-detail">
        <summary>
          Courses &amp; Bootcamps
          <Plus size={20} aria-hidden="true" className="more-icon" />
        </summary>
        <ul className="training">
          {trainingItems.map(item => (
            <li key={item.title}>
              <span className="dates">{item.date}</span>
              <span>{item.title}</span>
              <span>{item.issuer}</span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  )
}
