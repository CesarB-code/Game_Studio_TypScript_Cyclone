import 'bootstrap/dist/css/bootstrap.min.css';
import GameList from '../webPage_Components/GameList/GameList';
import { useEffect, useRef, useState } from 'react';
import * as Interaction from '../../DrawingFunctions/InteractionMethods';
import BoilerPlate from '../webPage_Components/NavBar/NavBar';
import { Row, Col, Container } from 'react-bootstrap';
import SideBar from '../webPage_Components/SideBar/SIdeBar';
import './VideoHome.css';
import AISoftware from '../webPage_Components/AISoftware/AiSoftware';
import UnityDemo from '../webPage_Components/UnityDemo/UnityDemo';
import overlayImage from '../../assets/komiko-33631327.png';
import '../../index.css';
import BottomWebLinks from '../webPage_Components/BottomWebLinks/BottonWebLinks';
import ContentCarousel from '../webPage_Components/ContentCarousel/ContentCarousel';
import { motion } from "motion/react"

function VideoHome() {
  const canvasRef1 = useRef(null);
  const [unityInstance1, setUnityInstance1] = useState(null);

  let element = useRef(null);
  let rowElement = useRef(null);

  let element2 = useRef(null);
  let rowElement2 = useRef(null);

  useEffect(() => {
    function addMargin(row: any, ele: any) {
      if (row.current && ele.current) {
        ele.current.style.marginRight = 'auto';
      }
    }

    addMargin(rowElement, element);
    addMargin(rowElement2, element2);
  }, []);

  Interaction.SetState();

  return (
    <Container
      fluid
      style={{
        width: '100vw',
        minHeight: '100vh',
        backgroundColor: 'blue',
        backgroundImage: `url("${overlayImage}")`,
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
      }}
    >
      <Row>
        <BoilerPlate />
      </Row>
      
      <Row>
      
      
      <Row
        style={{
          backgroundColor: 'transparent',
          height: '100vh',
          overflowX: 'hidden',
          overflowY: 'scroll',
          margin: '0px',
        }}
      >
        <Row style={{ marginTop: '60px' }}>
          
        </Row>
        <Row
          className="video-Row align-items-center justify-content-center"
          style={{ backgroundColor: 'transparent', marginBottom: '40px' }}
        >
          <Col className="col-4">
            <div style={{ color: 'white', textAlign: 'center', padding: '30px' }}>
              <h2
                style={{
                  fontFamily: 'fantasy',
                  fontSize: '32px',
                  marginBottom: '20px',
                  textShadow: '2px 2px 4px black',
                }}
              >
                Welcome to Cyclone Game Studio
              </h2>
              
             
            </div>
          </Col>
          <Col className="col-6 d-flex align-items-center justify-content-center"style={{ height: '100%' }}>
            <ContentCarousel/>
          </Col>
        </Row>
<Row
          className="video-Row align-items-center justify-content-center"
          style={{
            backgroundColor: 'transparent',
            marginBottom: '30px',
            marginTop: '40px',
          }}
        >
          <Col className="col-10">
            
          </Col>
        </Row>
         <Row style={{ height: '450px', width: '100vw', paddingBottom: '50px' }}>
          <GameList button1="Play Demo" button2="Go To Store " />
        </Row>
        <Row
          className="video-Row align-items-center justify-content-center"
          style={{ backgroundColor: 'transparent' }}
        >
          <Col>
            <Row className="align-items-center justify-content-center">
              <Row style={{ margin: '0px', padding: '0px' }}>
                <Row className="justify-content-center" ref={rowElement}>
                   <Row >
                    
                  </Row>
                  <Row>
                     <AISoftware />
                  </Row>
                   
                  
                 
                </Row>
                <Row ref={rowElement2}>
                  <Col ref={element2} className="col-4 d-flex align-items-center">
                    <div style={{ color: 'white', textAlign: 'center', padding: '20px' }}>
                      <h3
                        style={{
                          fontFamily: 'fantasy',
                          fontSize: '28px',
                          textShadow: '2px 2px 4px black',
                        }}
                      >
                        Interactive Unity Demo
                      </h3>
                      <p style={{ textShadow: '2px 2px 4px black' }}>
                        Experience our real-time 3D game engine capabilities. Interact with fully rendered scenes, dynamic lighting, and immersive graphics powered by Unity. This demo showcases the technical prowess behind Cyclone's latest gaming experiences.
                      </p>
                    </div>
                  </Col>
                  <Col className="col-4 d-flex">
                    <UnityDemo
                      useRef={canvasRef1}
                      useState={{
                        unityInstance: unityInstance1,
                        unityInstance1,
                        setUnityInstance1,
                      }}
                    />
                  </Col>
                </Row>
              </Row>
            </Row>
          </Col>
        </Row>

         <Row>
        <BottomWebLinks />
      </Row>

       
      </Row>
      
      </Row>
     
    </Container>
  )
}
  


export default VideoHome;