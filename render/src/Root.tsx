import React from 'react';
import {Composition, Still} from 'remotion';
import '@fontsource/montserrat/800.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/cairo/600.css';
import '@fontsource/cairo/700.css';
import {SeriesVideo, SeriesCover, SeriesCover2} from './engine';
import {SeriesVideo2} from './engine2';
import {StadiumCover} from './stadiumCover';
import {CreativeCover} from './creativeCover';
import {Series5} from './Root5';
import {Series6} from './Root6';
import {SeriesVideo3} from './engine3';
import v31 from './specs/v31.json';
import v32 from './specs/v32.json';
import v33 from './specs/v33.json';
import v34 from './specs/v34.json';
import v35 from './specs/v35.json';
import v36 from './specs/v36.json';
import v37 from './specs/v37.json';
import v38 from './specs/v38.json';
import v39 from './specs/v39.json';
import v40 from './specs/v40.json';
import v41 from './specs/v41.json';
import v42 from './specs/v42.json';
import v43 from './specs/v43.json';
import v44 from './specs/v44.json';
import v45 from './specs/v45.json';
import v46 from './specs/v46.json';
import v47 from './specs/v47.json';
import v48 from './specs/v48.json';
import v49 from './specs/v49.json';
import v50 from './specs/v50.json';

import v11 from './specs/v11.json';
import v12 from './specs/v12.json';
import v13 from './specs/v13.json';
import v14 from './specs/v14.json';
import v15 from './specs/v15.json';
import v16 from './specs/v16.json';
import v17 from './specs/v17.json';
import v18 from './specs/v18.json';
import v19 from './specs/v19.json';
import v20 from './specs/v20.json';
import v21 from './specs/v21.json';
import v22 from './specs/v22.json';
import v23 from './specs/v23.json';
import v24 from './specs/v24.json';
import v25 from './specs/v25.json';
import v26 from './specs/v26.json';
import v27 from './specs/v27.json';
import v28 from './specs/v28.json';
import v29 from './specs/v29.json';
import v30 from './specs/v30.json';

import v01 from './specs/v01.json';
import v02 from './specs/v02.json';
import v03 from './specs/v03.json';
import v04 from './specs/v04.json';
import v05 from './specs/v05.json';
import v06 from './specs/v06.json';
import v07 from './specs/v07.json';
import v08 from './specs/v08.json';
import v09 from './specs/v09.json';
import v10 from './specs/v10.json';
import {Video01, Teaser01, AltHook01, Cover01, TacticsClip} from './Video01';

export const Root: React.FC = () => (
  <>
    <Series5 />
    <Series6 />
    <Composition id="AOF01-Master" component={Video01} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Composition id="AOF01-Teaser15" component={Teaser01} durationInFrames={375} fps={25} width={1080} height={1920} />
    <Composition id="AOF01-AltHook3" component={AltHook01} durationInFrames={75} fps={25} width={1080} height={1920} />
    <Composition id="AOF01-TacticsClip" component={TacticsClip} durationInFrames={125} fps={25} width={1080} height={1920} />
    <Still id="AOF01-Cover" component={Cover01} width={1080} height={1920} />
    <Composition id="S2-v01" component={SeriesVideo} defaultProps={{spec: v01}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S2-v01-cover" component={SeriesCover} defaultProps={{spec: v01}} width={1080} height={1920} />
    <Composition id="S2-v02" component={SeriesVideo} defaultProps={{spec: v02}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S2-v02-cover" component={SeriesCover} defaultProps={{spec: v02}} width={1080} height={1920} />
    <Composition id="S2-v03" component={SeriesVideo} defaultProps={{spec: v03}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S2-v03-cover" component={SeriesCover} defaultProps={{spec: v03}} width={1080} height={1920} />
    <Composition id="S2-v04" component={SeriesVideo} defaultProps={{spec: v04}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S2-v04-cover" component={SeriesCover} defaultProps={{spec: v04}} width={1080} height={1920} />
    <Composition id="S2-v05" component={SeriesVideo} defaultProps={{spec: v05}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S2-v05-cover" component={SeriesCover} defaultProps={{spec: v05}} width={1080} height={1920} />
    <Composition id="S2-v06" component={SeriesVideo} defaultProps={{spec: v06}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S2-v06-cover" component={SeriesCover} defaultProps={{spec: v06}} width={1080} height={1920} />
    <Composition id="S2-v07" component={SeriesVideo} defaultProps={{spec: v07}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S2-v07-cover" component={SeriesCover} defaultProps={{spec: v07}} width={1080} height={1920} />
    <Composition id="S2-v08" component={SeriesVideo} defaultProps={{spec: v08}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S2-v08-cover" component={SeriesCover} defaultProps={{spec: v08}} width={1080} height={1920} />
    <Composition id="S2-v09" component={SeriesVideo} defaultProps={{spec: v09}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S2-v09-cover" component={SeriesCover} defaultProps={{spec: v09}} width={1080} height={1920} />
    <Composition id="S2-v10" component={SeriesVideo} defaultProps={{spec: v10}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S2-v10-cover" component={SeriesCover} defaultProps={{spec: v10}} width={1080} height={1920} />
    <Still id="S2-v01-cover2" component={SeriesCover2} defaultProps={{spec: v01}} width={1080} height={1920} />
    <Still id="S2-v02-cover2" component={SeriesCover2} defaultProps={{spec: v02}} width={1080} height={1920} />
    <Still id="S2-v03-cover2" component={SeriesCover2} defaultProps={{spec: v03}} width={1080} height={1920} />
    <Still id="S2-v04-cover2" component={SeriesCover2} defaultProps={{spec: v04}} width={1080} height={1920} />
    <Still id="S2-v05-cover2" component={SeriesCover2} defaultProps={{spec: v05}} width={1080} height={1920} />
    <Still id="S2-v06-cover2" component={SeriesCover2} defaultProps={{spec: v06}} width={1080} height={1920} />
    <Still id="S2-v07-cover2" component={SeriesCover2} defaultProps={{spec: v07}} width={1080} height={1920} />
    <Still id="S2-v08-cover2" component={SeriesCover2} defaultProps={{spec: v08}} width={1080} height={1920} />
    <Still id="S2-v09-cover2" component={SeriesCover2} defaultProps={{spec: v09}} width={1080} height={1920} />
    <Still id="S2-v10-cover2" component={SeriesCover2} defaultProps={{spec: v10}} width={1080} height={1920} />
    <Composition id="S3-v11" component={SeriesVideo2} defaultProps={{spec: v11}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v11-cover" component={SeriesCover2} defaultProps={{spec: v11}} width={1080} height={1920} />
    <Composition id="S3-v12" component={SeriesVideo2} defaultProps={{spec: v12}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v12-cover" component={SeriesCover2} defaultProps={{spec: v12}} width={1080} height={1920} />
    <Composition id="S3-v13" component={SeriesVideo2} defaultProps={{spec: v13}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v13-cover" component={SeriesCover2} defaultProps={{spec: v13}} width={1080} height={1920} />
    <Composition id="S3-v14" component={SeriesVideo2} defaultProps={{spec: v14}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v14-cover" component={SeriesCover2} defaultProps={{spec: v14}} width={1080} height={1920} />
    <Composition id="S3-v15" component={SeriesVideo2} defaultProps={{spec: v15}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v15-cover" component={SeriesCover2} defaultProps={{spec: v15}} width={1080} height={1920} />
    <Composition id="S3-v16" component={SeriesVideo2} defaultProps={{spec: v16}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v16-cover" component={SeriesCover2} defaultProps={{spec: v16}} width={1080} height={1920} />
    <Composition id="S3-v17" component={SeriesVideo2} defaultProps={{spec: v17}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v17-cover" component={SeriesCover2} defaultProps={{spec: v17}} width={1080} height={1920} />
    <Composition id="S3-v18" component={SeriesVideo2} defaultProps={{spec: v18}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v18-cover" component={SeriesCover2} defaultProps={{spec: v18}} width={1080} height={1920} />
    <Composition id="S3-v19" component={SeriesVideo2} defaultProps={{spec: v19}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v19-cover" component={SeriesCover2} defaultProps={{spec: v19}} width={1080} height={1920} />
    <Composition id="S3-v20" component={SeriesVideo2} defaultProps={{spec: v20}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v20-cover" component={SeriesCover2} defaultProps={{spec: v20}} width={1080} height={1920} />
    <Composition id="S3-v21" component={SeriesVideo2} defaultProps={{spec: v21}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v21-cover" component={SeriesCover2} defaultProps={{spec: v21}} width={1080} height={1920} />
    <Composition id="S3-v22" component={SeriesVideo2} defaultProps={{spec: v22}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v22-cover" component={SeriesCover2} defaultProps={{spec: v22}} width={1080} height={1920} />
    <Composition id="S3-v23" component={SeriesVideo2} defaultProps={{spec: v23}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v23-cover" component={SeriesCover2} defaultProps={{spec: v23}} width={1080} height={1920} />
    <Composition id="S3-v24" component={SeriesVideo2} defaultProps={{spec: v24}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v24-cover" component={SeriesCover2} defaultProps={{spec: v24}} width={1080} height={1920} />
    <Composition id="S3-v25" component={SeriesVideo2} defaultProps={{spec: v25}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v25-cover" component={SeriesCover2} defaultProps={{spec: v25}} width={1080} height={1920} />
    <Composition id="S3-v26" component={SeriesVideo2} defaultProps={{spec: v26}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v26-cover" component={SeriesCover2} defaultProps={{spec: v26}} width={1080} height={1920} />
    <Composition id="S3-v27" component={SeriesVideo2} defaultProps={{spec: v27}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v27-cover" component={SeriesCover2} defaultProps={{spec: v27}} width={1080} height={1920} />
    <Composition id="S3-v28" component={SeriesVideo2} defaultProps={{spec: v28}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v28-cover" component={SeriesCover2} defaultProps={{spec: v28}} width={1080} height={1920} />
    <Composition id="S3-v29" component={SeriesVideo2} defaultProps={{spec: v29}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v29-cover" component={SeriesCover2} defaultProps={{spec: v29}} width={1080} height={1920} />
    <Composition id="S3-v30" component={SeriesVideo2} defaultProps={{spec: v30}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="S3-v30-cover" component={SeriesCover2} defaultProps={{spec: v30}} width={1080} height={1920} />
    <Still id="SC-v01" component={StadiumCover} defaultProps={{spec: v01}} width={1080} height={1920} />
    <Still id="SC-v02" component={StadiumCover} defaultProps={{spec: v02}} width={1080} height={1920} />
    <Still id="SC-v03" component={StadiumCover} defaultProps={{spec: v03}} width={1080} height={1920} />
    <Still id="SC-v04" component={StadiumCover} defaultProps={{spec: v04}} width={1080} height={1920} />
    <Still id="SC-v05" component={StadiumCover} defaultProps={{spec: v05}} width={1080} height={1920} />
    <Still id="SC-v06" component={StadiumCover} defaultProps={{spec: v06}} width={1080} height={1920} />
    <Still id="SC-v07" component={StadiumCover} defaultProps={{spec: v07}} width={1080} height={1920} />
    <Still id="SC-v08" component={StadiumCover} defaultProps={{spec: v08}} width={1080} height={1920} />
    <Still id="SC-v09" component={StadiumCover} defaultProps={{spec: v09}} width={1080} height={1920} />
    <Still id="SC-v10" component={StadiumCover} defaultProps={{spec: v10}} width={1080} height={1920} />
    <Still id="SC-v11" component={StadiumCover} defaultProps={{spec: v11}} width={1080} height={1920} />
    <Still id="SC-v12" component={StadiumCover} defaultProps={{spec: v12}} width={1080} height={1920} />
    <Still id="SC-v13" component={StadiumCover} defaultProps={{spec: v13}} width={1080} height={1920} />
    <Still id="SC-v14" component={StadiumCover} defaultProps={{spec: v14}} width={1080} height={1920} />
    <Still id="SC-v15" component={StadiumCover} defaultProps={{spec: v15}} width={1080} height={1920} />
    <Still id="SC-v16" component={StadiumCover} defaultProps={{spec: v16}} width={1080} height={1920} />
    <Still id="SC-v17" component={StadiumCover} defaultProps={{spec: v17}} width={1080} height={1920} />
    <Still id="SC-v18" component={StadiumCover} defaultProps={{spec: v18}} width={1080} height={1920} />
    <Still id="SC-v19" component={StadiumCover} defaultProps={{spec: v19}} width={1080} height={1920} />
    <Still id="SC-v20" component={StadiumCover} defaultProps={{spec: v20}} width={1080} height={1920} />
    <Still id="SC-v21" component={StadiumCover} defaultProps={{spec: v21}} width={1080} height={1920} />
    <Still id="SC-v22" component={StadiumCover} defaultProps={{spec: v22}} width={1080} height={1920} />
    <Still id="SC-v23" component={StadiumCover} defaultProps={{spec: v23}} width={1080} height={1920} />
    <Still id="SC-v24" component={StadiumCover} defaultProps={{spec: v24}} width={1080} height={1920} />
    <Still id="SC-v25" component={StadiumCover} defaultProps={{spec: v25}} width={1080} height={1920} />
    <Still id="SC-v26" component={StadiumCover} defaultProps={{spec: v26}} width={1080} height={1920} />
    <Still id="SC-v27" component={StadiumCover} defaultProps={{spec: v27}} width={1080} height={1920} />
    <Still id="SC-v28" component={StadiumCover} defaultProps={{spec: v28}} width={1080} height={1920} />
    <Still id="SC-v29" component={StadiumCover} defaultProps={{spec: v29}} width={1080} height={1920} />
    <Still id="SC-v30" component={StadiumCover} defaultProps={{spec: v30}} width={1080} height={1920} />
    <Composition id="S4-v31" component={SeriesVideo3} defaultProps={{spec: v31}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v31" component={StadiumCover} defaultProps={{spec: v31}} width={1080} height={1920} />
    <Composition id="S4-v32" component={SeriesVideo3} defaultProps={{spec: v32}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v32" component={StadiumCover} defaultProps={{spec: v32}} width={1080} height={1920} />
    <Composition id="S4-v33" component={SeriesVideo3} defaultProps={{spec: v33}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v33" component={StadiumCover} defaultProps={{spec: v33}} width={1080} height={1920} />
    <Composition id="S4-v34" component={SeriesVideo3} defaultProps={{spec: v34}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v34" component={StadiumCover} defaultProps={{spec: v34}} width={1080} height={1920} />
    <Composition id="S4-v35" component={SeriesVideo3} defaultProps={{spec: v35}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v35" component={StadiumCover} defaultProps={{spec: v35}} width={1080} height={1920} />
    <Composition id="S4-v36" component={SeriesVideo3} defaultProps={{spec: v36}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v36" component={StadiumCover} defaultProps={{spec: v36}} width={1080} height={1920} />
    <Composition id="S4-v37" component={SeriesVideo3} defaultProps={{spec: v37}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v37" component={StadiumCover} defaultProps={{spec: v37}} width={1080} height={1920} />
    <Composition id="S4-v38" component={SeriesVideo3} defaultProps={{spec: v38}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v38" component={StadiumCover} defaultProps={{spec: v38}} width={1080} height={1920} />
    <Composition id="S4-v39" component={SeriesVideo3} defaultProps={{spec: v39}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v39" component={StadiumCover} defaultProps={{spec: v39}} width={1080} height={1920} />
    <Composition id="S4-v40" component={SeriesVideo3} defaultProps={{spec: v40}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v40" component={StadiumCover} defaultProps={{spec: v40}} width={1080} height={1920} />
    <Composition id="S4-v41" component={SeriesVideo3} defaultProps={{spec: v41}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v41" component={StadiumCover} defaultProps={{spec: v41}} width={1080} height={1920} />
    <Composition id="S4-v42" component={SeriesVideo3} defaultProps={{spec: v42}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v42" component={StadiumCover} defaultProps={{spec: v42}} width={1080} height={1920} />
    <Composition id="S4-v43" component={SeriesVideo3} defaultProps={{spec: v43}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v43" component={StadiumCover} defaultProps={{spec: v43}} width={1080} height={1920} />
    <Composition id="S4-v44" component={SeriesVideo3} defaultProps={{spec: v44}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v44" component={StadiumCover} defaultProps={{spec: v44}} width={1080} height={1920} />
    <Composition id="S4-v45" component={SeriesVideo3} defaultProps={{spec: v45}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v45" component={StadiumCover} defaultProps={{spec: v45}} width={1080} height={1920} />
    <Composition id="S4-v46" component={SeriesVideo3} defaultProps={{spec: v46}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v46" component={StadiumCover} defaultProps={{spec: v46}} width={1080} height={1920} />
    <Composition id="S4-v47" component={SeriesVideo3} defaultProps={{spec: v47}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v47" component={StadiumCover} defaultProps={{spec: v47}} width={1080} height={1920} />
    <Composition id="S4-v48" component={SeriesVideo3} defaultProps={{spec: v48}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v48" component={StadiumCover} defaultProps={{spec: v48}} width={1080} height={1920} />
    <Composition id="S4-v49" component={SeriesVideo3} defaultProps={{spec: v49}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v49" component={StadiumCover} defaultProps={{spec: v49}} width={1080} height={1920} />
    <Composition id="S4-v50" component={SeriesVideo3} defaultProps={{spec: v50}} durationInFrames={1500} fps={25} width={1080} height={1920} />
    <Still id="SC-v50" component={StadiumCover} defaultProps={{spec: v50}} width={1080} height={1920} />
    <Still id="CC-v01" component={CreativeCover} defaultProps={{spec: v01}} width={1080} height={1920} />
    <Still id="CC-v02" component={CreativeCover} defaultProps={{spec: v02}} width={1080} height={1920} />
    <Still id="CC-v03" component={CreativeCover} defaultProps={{spec: v03}} width={1080} height={1920} />
    <Still id="CC-v04" component={CreativeCover} defaultProps={{spec: v04}} width={1080} height={1920} />
    <Still id="CC-v05" component={CreativeCover} defaultProps={{spec: v05}} width={1080} height={1920} />
    <Still id="CC-v06" component={CreativeCover} defaultProps={{spec: v06}} width={1080} height={1920} />
    <Still id="CC-v07" component={CreativeCover} defaultProps={{spec: v07}} width={1080} height={1920} />
    <Still id="CC-v08" component={CreativeCover} defaultProps={{spec: v08}} width={1080} height={1920} />
    <Still id="CC-v09" component={CreativeCover} defaultProps={{spec: v09}} width={1080} height={1920} />
    <Still id="CC-v10" component={CreativeCover} defaultProps={{spec: v10}} width={1080} height={1920} />
    <Still id="CC-v11" component={CreativeCover} defaultProps={{spec: v11}} width={1080} height={1920} />
    <Still id="CC-v12" component={CreativeCover} defaultProps={{spec: v12}} width={1080} height={1920} />
    <Still id="CC-v13" component={CreativeCover} defaultProps={{spec: v13}} width={1080} height={1920} />
    <Still id="CC-v14" component={CreativeCover} defaultProps={{spec: v14}} width={1080} height={1920} />
    <Still id="CC-v15" component={CreativeCover} defaultProps={{spec: v15}} width={1080} height={1920} />
    <Still id="CC-v16" component={CreativeCover} defaultProps={{spec: v16}} width={1080} height={1920} />
    <Still id="CC-v17" component={CreativeCover} defaultProps={{spec: v17}} width={1080} height={1920} />
    <Still id="CC-v18" component={CreativeCover} defaultProps={{spec: v18}} width={1080} height={1920} />
    <Still id="CC-v19" component={CreativeCover} defaultProps={{spec: v19}} width={1080} height={1920} />
    <Still id="CC-v20" component={CreativeCover} defaultProps={{spec: v20}} width={1080} height={1920} />
    <Still id="CC-v21" component={CreativeCover} defaultProps={{spec: v21}} width={1080} height={1920} />
    <Still id="CC-v22" component={CreativeCover} defaultProps={{spec: v22}} width={1080} height={1920} />
    <Still id="CC-v23" component={CreativeCover} defaultProps={{spec: v23}} width={1080} height={1920} />
    <Still id="CC-v24" component={CreativeCover} defaultProps={{spec: v24}} width={1080} height={1920} />
    <Still id="CC-v25" component={CreativeCover} defaultProps={{spec: v25}} width={1080} height={1920} />
    <Still id="CC-v26" component={CreativeCover} defaultProps={{spec: v26}} width={1080} height={1920} />
    <Still id="CC-v27" component={CreativeCover} defaultProps={{spec: v27}} width={1080} height={1920} />
    <Still id="CC-v28" component={CreativeCover} defaultProps={{spec: v28}} width={1080} height={1920} />
    <Still id="CC-v29" component={CreativeCover} defaultProps={{spec: v29}} width={1080} height={1920} />
    <Still id="CC-v30" component={CreativeCover} defaultProps={{spec: v30}} width={1080} height={1920} />
    <Still id="CC-v31" component={CreativeCover} defaultProps={{spec: v31}} width={1080} height={1920} />
    <Still id="CC-v32" component={CreativeCover} defaultProps={{spec: v32}} width={1080} height={1920} />
    <Still id="CC-v33" component={CreativeCover} defaultProps={{spec: v33}} width={1080} height={1920} />
    <Still id="CC-v34" component={CreativeCover} defaultProps={{spec: v34}} width={1080} height={1920} />
    <Still id="CC-v35" component={CreativeCover} defaultProps={{spec: v35}} width={1080} height={1920} />
    <Still id="CC-v36" component={CreativeCover} defaultProps={{spec: v36}} width={1080} height={1920} />
    <Still id="CC-v37" component={CreativeCover} defaultProps={{spec: v37}} width={1080} height={1920} />
    <Still id="CC-v38" component={CreativeCover} defaultProps={{spec: v38}} width={1080} height={1920} />
    <Still id="CC-v39" component={CreativeCover} defaultProps={{spec: v39}} width={1080} height={1920} />
    <Still id="CC-v40" component={CreativeCover} defaultProps={{spec: v40}} width={1080} height={1920} />
    <Still id="CC-v41" component={CreativeCover} defaultProps={{spec: v41}} width={1080} height={1920} />
    <Still id="CC-v42" component={CreativeCover} defaultProps={{spec: v42}} width={1080} height={1920} />
    <Still id="CC-v43" component={CreativeCover} defaultProps={{spec: v43}} width={1080} height={1920} />
    <Still id="CC-v44" component={CreativeCover} defaultProps={{spec: v44}} width={1080} height={1920} />
    <Still id="CC-v45" component={CreativeCover} defaultProps={{spec: v45}} width={1080} height={1920} />
    <Still id="CC-v46" component={CreativeCover} defaultProps={{spec: v46}} width={1080} height={1920} />
    <Still id="CC-v47" component={CreativeCover} defaultProps={{spec: v47}} width={1080} height={1920} />
    <Still id="CC-v48" component={CreativeCover} defaultProps={{spec: v48}} width={1080} height={1920} />
    <Still id="CC-v49" component={CreativeCover} defaultProps={{spec: v49}} width={1080} height={1920} />
    <Still id="CC-v50" component={CreativeCover} defaultProps={{spec: v50}} width={1080} height={1920} />
  </>
);
