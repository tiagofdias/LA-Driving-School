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
      <li><a href="https://sketchfab.com/3d-models/need-some-space-d6521362b37b48e3a82bce4911409303">Need some space?</a> by <a href="https://sketchfab.com/norgeotloic">Loïc Norgeot</a>, the galaxy over the Moon, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></li>
      <li><a href="https://sketchfab.com/3d-models/blue-whale-textured-d24d19021c724c3a9134eebcb76b0e0f">Blue Whale</a> by <a href="https://sketchfab.com/ostapblendercg">Bohdan Lvov</a>, <a href="https://sketchfab.com/3d-models/killer-whale-63b680d7e58f463a9868ed7bf163094a">Killer Whale</a> by <a href="https://sketchfab.com/dashdu">Abner Wu</a>, <a href="https://sketchfab.com/3d-models/tiger-shark-galeocerdo-cuvier-9cb1b98c288f41cc822a8894933b061c">Tiger Shark</a> by <a href="https://sketchfab.com/majorgalah">Major</a>, <a href="https://sketchfab.com/3d-models/sailfish-5c7b14e21fba4eefad77c84edccfc9d2">Sailfish</a> by <a href="https://sketchfab.com/Mehrus">Mateus Schwaab</a>, <a href="https://sketchfab.com/3d-models/dolphin-c24dc835a6aa4d3c827450513525cdb8">Dolphin</a> by <a href="https://sketchfab.com/Alex_Pfe">Alex_Pfe</a>, <a href="https://sketchfab.com/3d-models/seahorse-sf-a803bd39df534becb587453c27a0a9a9">Seahorse</a> by <a href="https://sketchfab.com/kenchoo">kenchoo</a>, <a href="https://sketchfab.com/3d-models/hermit-crab-a2c561fb309144f8bb72d5e1f9b3410c">Hermit Crab</a> by <a href="https://sketchfab.com/ChoochooLi">ChoochooLi</a>, <a href="https://sketchfab.com/3d-models/sea-turtle-442800e6cfe0447ba51327f863c45d7e">Sea Turtle</a> by <a href="https://sketchfab.com/C.J..Goldman">C.J..Goldman</a>, <a href="https://sketchfab.com/3d-models/bobtail-squid-df3e65475a744dddac249df2c267a0ea">Bobtail Squid</a> by <a href="https://sketchfab.com/fenelope">Penny</a>, <a href="https://sketchfab.com/3d-models/diver-9a415258dec4449c9faf28f11a5b6831">Diver</a> by <a href="https://sketchfab.com/ucdavisterc">ucdavisterc</a>, who live in sunken Los Angeles, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, simplified. The <a href="https://sketchfab.com/3d-models/cc0-inflated-balloonfish-6e73c83cf10f4c6f8189dff3b4936ff6">Inflated Balloonfish</a> by <a href="https://sketchfab.com/ffishAsia-and-floraZia">ffish.asia / floraZia.com</a> is CC0</li>
      <li><a href="https://sketchfab.com/3d-models/yellow-heavy-robot-8k-downloadable-8fe08c70a9e1479e8d35d47e68b15afc">Yellow Heavy Robot</a> by <a href="https://sketchfab.com/adyatttt">🌴𝓜𝓪𝓻𝓽𝓪𝓻𝓴🌴</a> and <a href="https://sketchfab.com/3d-models/giant-armored-turtle-monster-f72a396176d047d0826a0f9430bfcad8">Giant Armored Turtle Monster</a> by <a href="https://sketchfab.com/s8819296">Pigcraft</a>, who fight on Broadway, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, simplified and given bones</li>
      <li><a href="https://sketchfab.com/3d-models/animated-t-rex-dinosaur-biting-attack-loop-5bbcadb7d9274843abb5ada35767dba1">Animated T-Rex Dinosaur Biting Attack Loop</a> and <a href="https://sketchfab.com/3d-models/animated-flying-pteradactal-dinosaur-loop-09f6b1ff7bfd4a2d8d9c0b9827f2a708">Animated Flying Pteradactal Dinosaur Loop</a> by <a href="https://sketchfab.com/LasquetiSpice">LasquetiSpice</a>, <a href="https://sketchfab.com/3d-models/triceratops-dinosaur-87527079bad44917ab1b98a456b46c7e">Triceratops dinosaur</a> and <a href="https://sketchfab.com/3d-models/stegosaur-dinosaur-34e641dcf62c437c844156d7ad2e68b8">Stegosaur dinosaur</a> by <a href="https://sketchfab.com/wojciechmiedziocha">wojciechmiedziocha</a>, with new bones and fewer triangles, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></li>
      <li><a href="https://sketchfab.com/3d-models/rainbow-trout-redband-442ab10476d0486e8eb689941bc4ad6e">Rainbow Trout, Redband</a> by <a href="https://sketchfab.com/E.A.Cornell">eb78</a>, <a href="https://sketchfab.com/3d-models/lahontan-cutthroat-trout-328ab52be1aa4e6aa9f843a47f2d0acb">Lahontan Cutthroat Trout</a> by <a href="https://sketchfab.com/ucdavisterc">ucdavisterc</a> and <a href="https://sketchfab.com/3d-models/mississippi-alligator-animated-downloadable-f0cc55fd5e4448e6bbd2ee65b2f1ea66">Mississippi Alligator (Animated, downloadable)</a> by <a href="https://sketchfab.com/andrey.">Андрей</a>, who live in the LA River, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, simplified. The <a href="https://sketchfab.com/3d-models/cc0-carp-cyprinus-carpio-animation-c79dcd2ce7074bac9ce3cb0c11eccb6b">Carp</a> by <a href="https://sketchfab.com/ffishAsia-and-floraZia">ffish.asia / floraZia.com</a> is CC0</li>
      <li><a href="https://sketchfab.com/3d-models/the-stables-82abdb57429b4074a9b42eb6f74eeb49">The Stables</a>, <a href="https://sketchfab.com/3d-models/the-armoury-adbe88dcf04d4a87a4c2f62ed6ca0880">The Armoury</a>, <a href="https://sketchfab.com/3d-models/the-smoking-room-2247ed77976a40b6ae81271cd6b149c8">The Smoking Room</a>, <a href="https://sketchfab.com/3d-models/the-billiards-room-79615d823a9149069dcd06c20bc9707f">The Billiards Room</a>, <a href="https://sketchfab.com/3d-models/the-great-drawing-room-feb9ad17e042418c8e759b81e3b2e5d7">The Great Drawing Room</a>, <a href="https://sketchfab.com/3d-models/the-picture-gallery-231fdb3e9e354c6faaa3c250f8c9988f">The Picture Gallery</a>, <a href="https://sketchfab.com/3d-models/the-dining-room-da3e970d523a46e4974b2357b6a9538e">The Dining Room</a> and <a href="https://sketchfab.com/3d-models/the-morning-room-338cfb58457f41078fc8af7730b52482">The Morning Room</a> of the mansion, scanned by <a href="https://sketchfab.com/TheHallwylMuseum">The Hallwyl Museum</a> in Stockholm, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, made lighter and darker</li>
      <li><a href="https://3d.si.edu/object/3d/figure-dancer:88de08dd-b8ab-470a-b987-ed6fe35def04">Figure of a Dancer</a>, the statue in the mansion, by Agathon Léonard, scanned by the Smithsonian (Cooper Hewitt), public domain, made lighter</li>
      <li><a href="https://sketchfab.com/3d-models/bicolor-cat-e623a618ca344a8393d7ba4d63ec23cf">Bicolor Cat</a> by <a href="https://sketchfab.com/kenchoo">kenchoo</a>, the cat at the front desk, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></li>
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
