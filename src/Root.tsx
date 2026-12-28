import { RaidSheet } from "./characters/RaidSheet";
import { BaghdadiSheet } from "./characters/BaghdadiSheet";
import { GaddafiSheet } from "./characters/GaddafiSheet";
import { LibyaSheet } from "./characters/LibyaSheet";
import { V01Cover } from "./v01/Cover";
import { HamdelWMSheet } from "./sponsor/HamdelWatermark";
import { HamdelWMOverlay } from "./sponsor/HamdelWMOverlay";
import { V03Cover } from "./v03/Cover";
import { ZarqawiSheet, ZARQAWI_SHEET } from "./characters/ZarqawiSheet";
import { BagramSheet, BAGRAM_SHEET } from "./characters/BagramSheet";
import { MaduroSheet, MADURO_SHEET } from "./characters/MaduroSheet";
import { V11PropSheet } from "./v11/PropSheet";
import { V11, V11_FRAMES, V11_FRAMES_YT } from "./v11/Video";
import { V11Cover } from "./v11/Cover";
import { V12, V12_FRAMES, V12_FRAMES_YT } from "./v12/Video";
import { V13, V13_FRAMES, V13_FRAMES_YT } from "./v13/Video";
import { V14, V14_FRAMES, V14_FRAMES_YT } from "./v14/Video";
import { V12Cover } from "./v12/Cover";
import { V13Cover, V13CoverB } from "./v13/Cover";
import { V15Cover } from "./v15/Cover";
import { V14Cover } from "./v14/Cover";
import { AtaturkSheet } from "./characters/AtaturkSheet";
import { V15, V15_FRAMES, V15_FRAMES_YT } from "./v15/Video";
import { TalibanSheet, TALIBAN_SHEET } from "./characters/TalibanSheet";
import { SadatSheet, SADAT_SHEET } from "./characters/SadatSheet";
import { MojahedinSheet, MOJAHEDIN_SHEET } from "./characters/MojahedinSheet";
import { V16, V16_FRAMES, V16_FRAMES_YT } from "./v16/Video";
import { V17, V17_FRAMES, V17_FRAMES_YT } from "./v17/Video";
import { V18, V18_FRAMES, V18YT, V18YT_FRAMES } from "./v18/Video";
import { BahrainSheet, BAHRAIN_SHEET } from "./characters/BahrainSheet";
import { V19, V19_FRAMES, V19Hook, V19_HOOK_FRAMES } from "./v19/Video";
import { V16Cover } from "./v16/Cover";
import { V17Cover } from "./v17/Cover";
import { V19Cover } from "./v19/Cover";
import { ErdoganSheet } from "./characters/ErdoganSheet";
import { V20, V20_FRAMES, V20Cover } from "./v20/Video";
import { V21, V21_FRAMES, V21Cover } from "./v21/Video";
import { V22, V22_FRAMES, V22Cover } from "./v22/Video";
import { V22SplitCover } from "./v22/Cover";
import { V23, V23_FRAMES } from "./v23/Video";
import { V23Cover } from "./v23/Cover";
import { GuillotineMechanism, GUILLOTINE_TEST_FRAMES } from "./guillotine/Mechanism";
import { MineVideo, MINE_FRAMES } from "./mine/Video";
import { SpaceVideo, SPACE_FRAMES } from "./space/Video";
import { BeeVideo, BEE_FRAMES } from "./bee/Video";
import { KitDemo, KIT_DEMO_FRAMES } from "./explainer/KitDemo";
import { BulletVideo, BULLET_FRAMES } from "./bullet/Video";
import { ZTDBannerA, ZTDBannerB, ZTDBannerC, ZTDBannerD, ZTDBanner, ZTDConcepts, ZTDLogo, ZTDMinimal, ZTDv2Profile, ZTDv2Sheet, ZTDv2Transparent, ZTDWatermark } from "./brand/ZeroToDone";
import { DZConcepts } from "./brand/DeepZoom";
import { MINE3D_FRAMES, MineTest3D } from "./three/MineTest3D";
import { MINE3D_REF_FRAMES, Mine3DRef } from "./mine3d/Mine3D";
import { HYBRID_FRAMES, HybridStillCut, HybridStillField, MineHybrid } from "./mine3d/Hybrid";
import { HYBRID2_FRAMES, Hybrid2StillCut, Hybrid2StillField, MineHybrid2 } from "./mine3d/HybridV2";
import { Ww1Sheet } from "./characters/Ww1Cast";
import { GuillotineVideo, GuillotineVideoEN, GUILLOTINE_EN_FRAMES, GUILLOTINE_FRAMES } from "./guillotine/Video";
import { NoSleepVideo, NOSLEEP_FRAMES } from "./nosleep/Video";
import { CastleCharSheet, CastleEnemySheet, CastleSet, CastleTopSet } from "./characters/CastleSheet";
import { BridgeVideo, BRIDGE_FRAMES } from "./bridge/Video";
import { CastleVideo, CASTLE_FRAMES } from "./castle/Video";
import { CastleCover } from "./castle/Cover";
import { CastleAnimaticTop, CASTLE_TOP_FRAMES } from "./castle/AnimaticTop";
import { CastleAnimatic, CASTLE_ANIM_FRAMES } from "./castle/Animatic";
import { V18Cover } from "./v18/Cover";
import { CHBanner, CHLogo, CHWatermark } from "./brand/ClippedHistory";
import { HashashinSheet, HASHASHIN_SHEET } from "./characters/HashashinSheet";
import { HashashinTargetsSheet, HASHASHIN_TARGETS_SHEET } from "./characters/HashashinTargetsSheet";
import { SYRIA_SHEET, SyriaSheet } from "./characters/SyriaSheet";
import { PUTIN_SHEET, PutinSheet } from "./characters/PutinSheet";
import "./index.css";
import "./fonts";
import { Composition } from "remotion";
import { Demo, demoSchema } from "./demo/Demo";
import { CharacterSheet, SaddamCloseup } from "./characters/CharacterSheet";
import { SoldierSheet } from "./characters/SoldierSheet";
import { V01, V01_FRAMES } from "./v01/Video";
import { V02, V02_FRAMES } from "./v02/Video";
import { V02Cover } from "./v02/Cover";
import { V04Cover } from "./v04/Cover";
import { V05Cover } from "./v05/Cover";
import { V06Cover } from "./v06/Cover";
import { BinLadenSheet } from "./characters/BinLadenSheet";
import { FamilySheet } from "./characters/FamilySheet";
import { HitlerSheet } from "./characters/HitlerSheet";
import { JULANI_SHEET, JulaniSheet } from "./characters/JulaniSheet";
import { BalconyClose, BalconyWide, ElenaSheet, RomaniaSheet } from "./v05/Preview";
import { V03, V03_FRAMES } from "./v03/Video";
import { V04, V04_FRAMES } from "./v04/Video";
import { V05, V05_FRAMES } from "./v05/Video";
import { V06, V06_FRAMES, V06_FRAMES_YT } from "./v06/Video";
import { V07, V07_FRAMES, V07_FRAMES_YT } from "./v07/Video";
import { V07Cover } from "./v07/Cover";
import { V08Cover } from "./v08/Cover";
import { V09Cover } from "./v09/Cover";
import { V08, V08_FRAMES, V08_FRAMES_YT } from "./v08/Video";
import { V09, V09_FRAMES, V09_FRAMES_YT } from "./v09/Video";
import { V10, V10_FRAMES, V10_FRAMES_YT } from "./v10/Video";
import { V10Cover } from "./v10/Cover";
import { RazeWM } from "./brand/RazeWM";
import { HAMDEL_FRAMES, HamdelSponsor } from "./sponsor/Hamdel";
import { OutroInstaV2, OUTRO_INSTA_V2_FRAMES, OutroZTD, OUTRO_ZTD_FRAMES, OUTRO_INSTA_FRAMES, OUTRO_YT_EN_FRAMES, OUTRO_YT_FA_FRAMES, OutroInsta, OutroYTEn, OutroYTFa } from "./brand/Outros";

// Every video = one <Composition>. Add yours below (import it, give it an id, size, fps and length).
export const RemotionRoot: React.FC = () => (
  <>
    {/* Vertical reel 1080x1920, 30fps, 8 s */}
    <Composition id="Demo" component={Demo} width={1080} height={1920} fps={30} durationInFrames={240}
      defaultProps={demoSchema} />
    {/* Same scene, horizontal 1920x1080 (YouTube) */}
    <Composition id="Demo-Wide" component={Demo} width={1920} height={1080} fps={30} durationInFrames={240}
      defaultProps={demoSchema} />
    {/* Character sheet: Saddam variants (blink, talk, wave) */}
    <Composition id="Saddam-Sheet" component={CharacterSheet} width={1920} height={1080} fps={30} durationInFrames={160} />
    <Composition id="Saddam-Face" component={SaddamCloseup} width={1080} height={1080} fps={30} durationInFrames={1}
      defaultProps={{ variant: "uniform" as const, mood: "stern" as const }} />
    <Composition id="Soldiers-Sheet" component={SoldierSheet} width={1920} height={1080} fps={30} durationInFrames={160} />
    {/* Video 01: the capture of Saddam (Persian narration), vertical reel */}
    <Composition id="V01-Saddam" component={V01} width={1080} height={1920} fps={30} durationInFrames={V01_FRAMES}
      defaultProps={{ withAudio: true }} />
    {/* Sponsor outro: HamdelGap bot */}
    <Composition id="Sponsor-Hamdel" component={HamdelSponsor} width={1080} height={1920} fps={30} durationInFrames={HAMDEL_FRAMES} />
    <Composition id="Sponsor-Hamdel-Green" component={HamdelSponsor} width={1080} height={1920} fps={30} durationInFrames={HAMDEL_FRAMES} defaultProps={{ green: true }} />
    <Composition id="Hamdel-WM-Overlay" component={HamdelWMOverlay} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Hamdel-WM-Sheet" component={HamdelWMSheet} width={1080} height={260} fps={30} durationInFrames={1} />
    <Composition id="V02-Baghdadi" component={V02} width={1080} height={1920} fps={30} durationInFrames={V02_FRAMES}
      defaultProps={{ withAudio: true }} />
    <Composition id="V03-Gaddafi" component={V03} width={1080} height={1920} fps={30} durationInFrames={V03_FRAMES}
      defaultProps={{ withAudio: true }} />
    <Composition id="V04-Assad" component={V04} width={1080} height={1920} fps={30} durationInFrames={V04_FRAMES}
      defaultProps={{ withAudio: true }} />
    <Composition id="V05-Ceausescu" component={V05} width={1080} height={1920} fps={30} durationInFrames={V05_FRAMES}
      defaultProps={{ withAudio: true, wm: "none" as const }} />
    <Composition id="Raze-WM" component={RazeWM} width={600} height={600} fps={30} durationInFrames={1} defaultProps={{ layout: "square" as const }} />
    <Composition id="Raze-WM-Wide" component={RazeWM} width={1200} height={300} fps={30} durationInFrames={1} defaultProps={{ layout: "wide" as const }} />
    <Composition id="Syria-Sheet" component={SyriaSheet} width={SYRIA_SHEET.w} height={SYRIA_SHEET.h} fps={30} durationInFrames={60} />
    <Composition id="Putin-Sheet" component={PutinSheet} width={PUTIN_SHEET.w} height={PUTIN_SHEET.h} fps={30} durationInFrames={60} />
    <Composition id="V03-Cover" component={V03Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V02-Cover" component={V02Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Romania-Sheet" component={RomaniaSheet} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Elena-Sheet" component={ElenaSheet} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V05-BalconyWide" component={BalconyWide} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V05-BalconyClose" component={BalconyClose} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="BinLadenSheet" component={BinLadenSheet} width={1800} height={1720} fps={30} durationInFrames={1} />
    <Composition id="FamilySheet" component={FamilySheet} width={1500} height={660} fps={30} durationInFrames={1} />
    <Composition id="HitlerSheet" component={HitlerSheet} width={1800} height={1720} fps={30} durationInFrames={1} />
    <Composition id="V05-Cover" component={V05Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V06-Cover" component={V06Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V06-BinLaden" component={V06} width={1080} height={1920} fps={30} durationInFrames={V06_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="V06-BinLaden-YT" component={V06} width={1080} height={1920} fps={30} durationInFrames={V06_FRAMES_YT} defaultProps={{ withAudio: true, version: "youtube" as const }} />
    <Composition id="V07-Hitler" component={V07} width={1080} height={1920} fps={30} durationInFrames={V07_FRAMES} defaultProps={{ withAudio: true, version: "insta" as const }} />
    <Composition id="V07-Hitler-YT" component={V07} width={1080} height={1920} fps={30} durationInFrames={V07_FRAMES_YT} defaultProps={{ withAudio: true, version: "youtube" as const }} />
    <Composition id="V08-Sharaa" component={V08} width={1080} height={1920} fps={30} durationInFrames={V08_FRAMES} defaultProps={{ withAudio: true, version: "insta" as const }} />
    <Composition id="V08-Sharaa-YT" component={V08} width={1080} height={1920} fps={30} durationInFrames={V08_FRAMES_YT} defaultProps={{ withAudio: true, version: "youtube" as const }} />
    <Composition id="V09-Baghdadi-Messi" component={V09} width={1080} height={1920} fps={30} durationInFrames={V09_FRAMES} defaultProps={{ withAudio: true, version: "insta" as const }} />
    <Composition id="V09-Baghdadi-Messi-YT" component={V09} width={1080} height={1920} fps={30} durationInFrames={V09_FRAMES_YT} defaultProps={{ withAudio: true, version: "youtube" as const }} />
    <Composition id="V10-Zarqawi" component={V10} width={1080} height={1920} fps={30} durationInFrames={V10_FRAMES} defaultProps={{ withAudio: true, version: "insta" as const }} />
    <Composition id="V10-Zarqawi-YT" component={V10} width={1080} height={1920} fps={30} durationInFrames={V10_FRAMES_YT} defaultProps={{ withAudio: true, version: "youtube" as const }} />
    <Composition id="V10-Cover" component={V10Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V11-Bagram" component={V11} width={1080} height={1920} fps={30} durationInFrames={V11_FRAMES} defaultProps={{ withAudio: true, version: "insta" as const }} />
    <Composition id="V11-Bagram-YT" component={V11} width={1080} height={1920} fps={30} durationInFrames={V11_FRAMES_YT} defaultProps={{ withAudio: true, version: "youtube" as const }} />
    <Composition id="V11-Cover" component={V11Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V12-Maduro" component={V12} width={1080} height={1920} fps={30} durationInFrames={V12_FRAMES} defaultProps={{ withAudio: true, version: "insta" as const }} />
    <Composition id="V12-Maduro-YT" component={V12} width={1080} height={1920} fps={30} durationInFrames={V12_FRAMES_YT} defaultProps={{ withAudio: true, version: "youtube" as const }} />
    <Composition id="V12-Cover" component={V12Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V13-Cover" component={V13Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V14-Cover" component={V14Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V15-Cover" component={V15Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V13-Cover2" component={V13CoverB} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V14-Hashashin" component={V14} width={1080} height={1920} fps={30} durationInFrames={V14_FRAMES} defaultProps={{ withAudio: true, version: "insta" as const }} />
    <Composition id="V14-Hashashin-YT" component={V14} width={1080} height={1920} fps={30} durationInFrames={V14_FRAMES_YT} defaultProps={{ withAudio: true, version: "youtube" as const }} />
    <Composition id="V13-Ataturk" component={V13} width={1080} height={1920} fps={30} durationInFrames={V13_FRAMES} defaultProps={{ withAudio: true, version: "insta" as const }} />
    <Composition id="V13-Ataturk-YT" component={V13} width={1080} height={1920} fps={30} durationInFrames={V13_FRAMES_YT} defaultProps={{ withAudio: true, version: "youtube" as const }} />
    <Composition id="Ataturk-Sheet" component={AtaturkSheet} width={2160} height={2100} fps={30} durationInFrames={1} />
    <Composition id="V15-Taliban" component={V15} width={1080} height={1920} fps={30} durationInFrames={V15_FRAMES} defaultProps={{ withAudio: true, version: "insta" as const }} />
    <Composition id="V15-Taliban-YT" component={V15} width={1080} height={1920} fps={30} durationInFrames={V15_FRAMES_YT} defaultProps={{ withAudio: true, version: "youtube" as const }} />
    <Composition id="V16-Cover" component={V16Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V17-Cover" component={V17Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V19-Cover" component={V19Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V18-Cover" component={V18Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="CH-Logo" component={CHLogo} width={800} height={800} fps={30} durationInFrames={1} />
    <Composition id="CH-Banner" component={CHBanner} width={2560} height={1440} fps={30} durationInFrames={1} />
    <Composition id="CH-Watermark" component={CHWatermark} width={300} height={300} fps={30} durationInFrames={1} />
    <Composition id="ZTD-Logo" component={ZTDLogo} width={1080} height={1080} fps={30} durationInFrames={1} />
    <Composition id="ZTD-Concepts" component={ZTDConcepts} width={1920} height={1080} fps={30} durationInFrames={1} />
    <Composition id="ZTD-Banner" component={ZTDBanner} width={2560} height={1440} fps={30} durationInFrames={1} />
    <Composition id="ZTD-Watermark" component={ZTDWatermark} width={300} height={300} fps={30} durationInFrames={1} />
    <Composition id="ZTD-Minimal" component={ZTDMinimal} width={1920} height={1080} fps={30} durationInFrames={1} />
    <Composition id="ZTD2-Sheet" component={ZTDv2Sheet} width={2160} height={1080} fps={30} durationInFrames={1} />
    <Composition id="ZTD2-Transparent" component={ZTDv2Transparent} width={1080} height={1080} fps={30} durationInFrames={1} />
    <Composition id="ZTD-YT-Banner-A" component={ZTDBannerA} width={2560} height={1440} fps={30} durationInFrames={1} />
    <Composition id="ZTD-YT-Banner-B" component={ZTDBannerB} width={2560} height={1440} fps={30} durationInFrames={1} />
    <Composition id="ZTD-YT-Banner-C" component={ZTDBannerC} width={2560} height={1440} fps={30} durationInFrames={1} />
    <Composition id="ZTD-YT-Banner-D" component={ZTDBannerD} width={2560} height={1440} fps={30} durationInFrames={1} />
    <Composition id="ZTD2-Profile" component={ZTDv2Profile} width={1080} height={1080} fps={30} durationInFrames={1} />
    <Composition id="DZ-Concepts" component={DZConcepts} width={1920} height={1080} fps={30} durationInFrames={1} />
    <Composition id="Mine-3D-Test" component={MineTest3D} width={1080} height={1920} fps={30} durationInFrames={MINE3D_FRAMES} />
    <Composition id="Mine-3D-Ref" component={Mine3DRef} width={1080} height={1920} fps={30} durationInFrames={MINE3D_REF_FRAMES} />
    <Composition id="Mine-Hybrid-EN" component={MineHybrid} width={1080} height={1920} fps={30} durationInFrames={HYBRID_FRAMES} />
    <Composition id="Mine-Hybrid2-EN" component={MineHybrid2} width={1080} height={1920} fps={30} durationInFrames={HYBRID2_FRAMES} />
    <Composition id="Hybrid2-Still-Field" component={Hybrid2StillField} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Hybrid2-Still-Cut" component={Hybrid2StillCut} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Hybrid-Still-Field" component={HybridStillField} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Hybrid-Still-Cut" component={HybridStillCut} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="WW1-Soldier-Sheet" component={Ww1Sheet} width={1920} height={1080} fps={30} durationInFrames={150} />
    <Composition id="Outro-Insta" component={OutroInsta} width={1080} height={1920} fps={30} durationInFrames={OUTRO_INSTA_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Outro-YT-FA" component={OutroYTFa} width={1080} height={1920} fps={30} durationInFrames={OUTRO_YT_FA_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Outro-YT-FA-V2" component={OutroInstaV2} width={1080} height={1920} fps={30} durationInFrames={OUTRO_INSTA_V2_FRAMES} defaultProps={{ withAudio: true, yt: true }} />
    <Composition id="Outro-Insta-V2" component={OutroInstaV2} width={1080} height={1920} fps={30} durationInFrames={OUTRO_INSTA_V2_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Outro-ZTD-Insta" component={OutroZTD} width={1080} height={1920} fps={30} durationInFrames={OUTRO_ZTD_FRAMES} defaultProps={{ withAudio: true, insta: true }} />
    <Composition id="Outro-ZTD" component={OutroZTD} width={1080} height={1920} fps={30} durationInFrames={OUTRO_ZTD_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Outro-YT-EN" component={OutroYTEn} width={1080} height={1920} fps={30} durationInFrames={OUTRO_YT_EN_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="V16-Sadat" component={V16} width={1080} height={1920} fps={30} durationInFrames={V16_FRAMES} defaultProps={{ withAudio: true, version: "insta" as const }} />
    <Composition id="V17-Mojahedin" component={V17} width={1080} height={1920} fps={30} durationInFrames={V17_FRAMES} defaultProps={{ withAudio: true, version: "insta" as const }} />
    <Composition id="V17-Mojahedin-YT" component={V17} width={1080} height={1920} fps={30} durationInFrames={V17_FRAMES_YT} defaultProps={{ withAudio: true, version: "youtube" as const }} />
    <Composition id="V19-Bahrain" component={V19} width={1080} height={1920} fps={30} durationInFrames={V19_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="V19-Hook" component={V19Hook} width={1080} height={1920} fps={30} durationInFrames={V19_HOOK_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="V20-Erdogan" component={V20} width={1080} height={1920} fps={30} durationInFrames={V20_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="V20-Cover" component={V20Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V21-Rajavi" component={V21} width={1080} height={1920} fps={30} durationInFrames={V21_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="V21-Cover" component={V21Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V22-Putin" component={V22} width={1080} height={1920} fps={30} durationInFrames={V22_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="V22-Cover" component={V22SplitCover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V23-Hashashin" component={V23} width={1080} height={1920} fps={30} durationInFrames={V23_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Guillotine-FA" component={GuillotineVideo} width={1080} height={1920} fps={30} durationInFrames={GUILLOTINE_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="NoSleep-FA" component={NoSleepVideo} width={1080} height={1920} fps={30} durationInFrames={NOSLEEP_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Bridge-EN" component={BridgeVideo} width={1080} height={1920} fps={30} durationInFrames={BRIDGE_FRAMES} />
    <Composition id="Castle-Cover" component={CastleCover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Castle-EN" component={CastleVideo} width={1080} height={1920} fps={30} durationInFrames={CASTLE_FRAMES} />
    <Composition id="Castle-AnimaticTop" component={CastleAnimaticTop} width={1080} height={1920} fps={30} durationInFrames={CASTLE_TOP_FRAMES} />
    <Composition id="Castle-Animatic" component={CastleAnimatic} width={1080} height={1920} fps={30} durationInFrames={CASTLE_ANIM_FRAMES} />
    <Composition id="Castle-Char" component={CastleCharSheet} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="Castle-Top" component={CastleTopSet} width={1080} height={1920} fps={30} durationInFrames={90} defaultProps={{ stage: "start" as "start" | "palisade" | "full" | "siege" | "close" }} />
    <Composition id="Castle-Enemy" component={CastleEnemySheet} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="Castle-Set" component={CastleSet} width={1080} height={1920} fps={30} durationInFrames={90} defaultProps={{ stage: "start" as "start" | "palisade" | "full" | "night" }} />
    <Composition id="Space-EN" component={SpaceVideo} width={1080} height={1920} fps={30} durationInFrames={SPACE_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Bee-EN" component={BeeVideo} width={1080} height={1920} fps={30} durationInFrames={BEE_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Bullet-EN" component={BulletVideo} width={1080} height={1920} fps={30} durationInFrames={BULLET_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Explainer-Kit-Demo" component={KitDemo} width={1080} height={1920} fps={30} durationInFrames={KIT_DEMO_FRAMES} />
    <Composition id="Mine-EN" component={MineVideo} width={1080} height={1920} fps={30} durationInFrames={MINE_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Guillotine-EN" component={GuillotineVideoEN} width={1080} height={1920} fps={30} durationInFrames={GUILLOTINE_EN_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Guillotine-Mechanism-Test" component={GuillotineMechanism} width={1080} height={1920} fps={30} durationInFrames={GUILLOTINE_TEST_FRAMES} />
    <Composition id="V23-Cover" component={V23Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V22-Cover-Kremlin" component={V22Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Bahrain-Sheet" component={BahrainSheet} width={BAHRAIN_SHEET.w} height={BAHRAIN_SHEET.h} fps={30} durationInFrames={1} />
    <Composition id="V18-Saddam-EN" component={V18} width={1080} height={1920} fps={30} durationInFrames={V18_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="V18-YT" component={V18YT} width={1080} height={1920} fps={30} durationInFrames={V18YT_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="V16-Sadat-YT" component={V16} width={1080} height={1920} fps={30} durationInFrames={V16_FRAMES_YT} defaultProps={{ withAudio: true, version: "youtube" as const }} />
    <Composition id="Mojahedin-Sheet" component={MojahedinSheet} width={MOJAHEDIN_SHEET.w} height={MOJAHEDIN_SHEET.h} fps={30} durationInFrames={1} />
    <Composition id="Sadat-Sheet" component={SadatSheet} width={SADAT_SHEET.w} height={SADAT_SHEET.h} fps={30} durationInFrames={1} />
    <Composition id="Taliban-Sheet" component={TalibanSheet} width={TALIBAN_SHEET.w} height={TALIBAN_SHEET.h} fps={30} durationInFrames={1} />
    <Composition id="Hashashin-Sheet" component={HashashinSheet} width={HASHASHIN_SHEET.w} height={HASHASHIN_SHEET.h} fps={30} durationInFrames={1} />
    <Composition id="HashashinTargets-Sheet" component={HashashinTargetsSheet} width={HASHASHIN_TARGETS_SHEET.w} height={HASHASHIN_TARGETS_SHEET.h} fps={30} durationInFrames={1} />
    <Composition id="Zarqawi-Sheet" component={ZarqawiSheet} width={ZARQAWI_SHEET.w} height={ZARQAWI_SHEET.h} fps={30} durationInFrames={1} />
    <Composition id="Bagram-Sheet" component={BagramSheet} width={BAGRAM_SHEET.w} height={BAGRAM_SHEET.h} fps={30} durationInFrames={1} />
    <Composition id="Maduro-Sheet" component={MaduroSheet} width={MADURO_SHEET.w} height={MADURO_SHEET.h} fps={30} durationInFrames={1} />
    <Composition id="V11-Props" component={V11PropSheet} width={2160} height={3840} fps={30} durationInFrames={1} />
    <Composition id="Julani-Sheet" component={JulaniSheet} width={JULANI_SHEET.w} height={JULANI_SHEET.h} fps={30} durationInFrames={1} />
    <Composition id="V07-Cover" component={V07Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V08-Cover" component={V08Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V09-Cover" component={V09Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V04-Cover" component={V04Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="V01-Cover" component={V01Cover} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Baghdadi-Sheet" component={BaghdadiSheet} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="Gaddafi-Sheet" component={GaddafiSheet} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="Libya-Sheet" component={LibyaSheet} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="Raid-Sheet" component={RaidSheet} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="Erdogan-Sheet" component={ErdoganSheet} width={2160} height={1740} fps={30} durationInFrames={1} />
    {/* your videos */}
  </>
);
