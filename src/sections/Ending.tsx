import { SCHOOL } from '../content'
import { FLEET } from '../fleet'

const CreditList = () => (
  <>
    <ul>{FLEET.map((v) => <li key={v.id}><a href={v.credit.url}>{v.name}</a> by {v.credit.author}, {v.credit.licence}{v.paintable && ', customized'}</li>)}</ul>
    <ul>
      <li><a href="https://sketchfab.com/3d-models/downtown-los-angeles-4b1be5196c0d44e39cf86aebcaf099d8">Downtown Los Angeles</a> by <a href="https://sketchfab.com/ztrztr3">ztrztr</a>, the buildings of the city, moved onto our streets, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, with new walls, windows and shops</li>
      <li><a href="https://github.com/microsoft/Microsoft-Rocketbox">Microsoft Rocketbox</a>, the people and how they move, MIT license</li>
      <li><a href="https://github.com/dgreenheck/ez-tree">EZ-Tree</a> by Daniel Greenheck, the street trees, MIT license</li>
      <li><a href="https://polyhaven.com/models">Poly Haven</a>, the furniture, tools and street furniture, CC0</li>
      <li><a href="https://sketchfab.com/3d-models/fortnite-marty-mcfly-1985-2ebb26ef9a054c3ca2ebf9328055bb9a">Marty</a> and <a href="https://sketchfab.com/3d-models/fortnite-doc-brown-599ec378b0f8413b8e9b8edc8aca26c7">Doc</a> by Zorg_Sinister, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, simplified</li>
      <li><a href="https://sketchfab.com/3d-models/terra-x-planet-earth-in-3d-b48fffecf5984478b1fb943df6ec92d1">Terra-X Planet Earth</a> by <a href="https://sketchfab.com/arifxten3d">Arif | 3D Assets</a>, the Earth over the Moon, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, simplified</li>
      <li>"Bay Horse" by <a href="https://vinish.dev/free-3d-models/">vinish.dev</a>, how the horses move, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></li>
      <li><a href="https://ambientcg.com">ambientCG</a>, walls, rooms and shop windows, CC0</li>
    </ul>
    <p>All models were simplified and compressed for the web.</p>
  </>
)
export const Credits = () => <div className="credits"><h2>3D model credits</h2><CreditList /></div>

export const Ending = () => (
  <footer className="ending">
    <div className="ending-copy">
      <h2>The road’s all yours</h2>
      <a className="button button-signal" href="#book">Book a lesson</a>
    </div>
    <div className="ending-bar">
      <address>
        <a href={SCHOOL.map}>{SCHOOL.address[0]}<br />{SCHOOL.address[1]}</a>
        <a href={`tel:${SCHOOL.tel}`}>{SCHOOL.phone}</a>
      </address>
      <details className="credits">
        <summary>3D model credits</summary>
        <CreditList />
      </details>
      <p>© {new Date().getFullYear()} {SCHOOL.name}</p>
    </div>
  </footer>
)
