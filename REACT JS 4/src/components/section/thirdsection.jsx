import protectblue from "../../assets/protectBlue.png"
import secretblue from "../../assets/secretBlue.png"
import protectgreen from "../../assets/protectGreen.png"
import secretred from "../../assets/secretRed.png"
import backblue from "../../assets/backBlue.png"
import backgreen from "../../assets/backGreen.png"
import backred from "../../assets/backRed.png"

function Thirdsection() {
  return (
    <div className="thirdSectionContainer">
        <div className="thirdMain">
            <h1 className="thirdMainTitle">4 Ways to build <br/>your savings</h1>
            <p className="thirdMainText">Earn 5%-15% when you save with any <br/>of these Piggyvest plans </p>
            <button className="buttonStartSaving">Start Saving</button>
            <button className="buttonStartSavingMobile">Start Saving</button>
        </div>
        <div className="feature">
            <img src={protectblue} alt="" height="41px" width="43px"/>
            <h3 className="featureTitle">Automated Savings</h3>
            <p className="featureTextOdd">Build a dedicated saving on your <br/>term automatically or manually</p>
            <div className="goFeature">
                <img src={backblue} alt=""/>
                <p className="goFeatureText">Piggybank</p>
            </div>
        </div>
        <div className="feature">
            <img src={secretblue} alt="" height="41px" width="43px"/>
            <h3 className="featureTitle">Fixed Savings</h3>
            <p className="featureTextEven">Lock money away for a fixed duration <br/>with no access to it until maturity. it’s <br/>like having a custom fixed deposit,</p>
            <div className="goFeature">
                <img src={backblue} alt=""/>
                <p className="goFeatureText">Savelock</p>
            </div>
        </div>
        <div className="feature">
            <img src={protectgreen} alt="" height="41px" width="43px"/>
            <h3 className="featureTitle">Good oriented-Savings</h3>
            <p className="featureTextOdd">Build a dedicated saving on your <br/>term automatically or manually</p>
            <div className="goFeature">
                <img src={backgreen} alt=""/>
                <p className="goFeatureText">Piggybank</p>
            </div>
        </div>
        <div className="feature">
            <img src={secretred} alt="" height="41px" width="43px"/>
            <h3 className="featureTitle">Fixed Savings</h3>
            <p className="featureTextEven">Lock money away for a fixed duration <br/>with no access to it until maturity. it’s <br/>like having a custom fixed deposit,</p>
            <div className="goFeature">
                <img src={backred} alt=""/>
                <p className="goFeatureText">Savelock</p>
            </div>
        </div>
    </div>

  )
}

export default Thirdsection;