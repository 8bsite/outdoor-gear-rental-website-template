/** routes: a photo and a table of four walking routes with distance, ascent, time and grade */
export default function Routes() {
  return (
    <section id="routes" className="routes" data-8b-section="routes" aria-labelledby="routes-title">
      <figure className="routes-photo" data-8b-motion="window" data-8b-enter="96%">
        <img src="https://images.unsplash.com/photo-1788884225354-2b42e4780bdd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aGlrZXJzJTIwb24lMjByaWRnZSUyMHBhdGh8ZW58MXwwfHx8MTc5MTQ2Mjg0Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=910&amp;q=60" alt="A walker in an orange jacket on a narrow path along a steep grassy ridge" width="1600" height="1067" loading="lazy" />
      </figure>
      <div className="routes-copy">
        <h2 id="routes-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines" data-8b-enter="96%">A route card with every hire.</h2>
        <p className="routes-intro m-text-7">Written by the people who rent you the kit and walked again every spring. Four favourites from the shop door:</p>
        <table className="routes-table">
          <caption className="visually-hidden">Four walking routes that start from the shop</caption>
          {" "}
          <thead>
            <tr>
              <th scope="col">Route</th>
              <th scope="col">Distance</th>
              <th scope="col">Ascent</th>
              <th scope="col">Time</th>
              <th scope="col">Grade</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" className="m-text-4">Loughrigg Fell circuit</th>
              <td>9 km</td>
              <td>335 m</td>
              <td>3 hours</td>
              <td>
                <span className="m-badge">Easy</span>
              </td>
            </tr>
            <tr>
              <th scope="row" className="m-text-4">Wansfell and Troutbeck</th>
              <td>10 km</td>
              <td>480 m</td>
              <td>4 hours</td>
              <td>
                <span className="m-badge">Moderate</span>
              </td>
            </tr>
            <tr>
              <th scope="row" className="m-text-4">Langdale Pikes</th>
              <td>12 km</td>
              <td>750 m</td>
              <td>5 hours</td>
              <td>
                <span className="m-badge">Hard</span>
              </td>
            </tr>
            <tr>
              <th scope="row" className="m-text-4">Fairfield Horseshoe</th>
              <td>17 km</td>
              <td>1,000 m</td>
              <td>7 hours</td>
              <td>
                <span className="m-badge">Strenuous</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
