// A small, self-contained SVG character. Every instance owns its paint servers.
(() => {
  'use strict';
  let serial = 0;
  function svg({stage = 'baby', style = 0, look = 'idle'} = {}) {
    const id = 'duck' + (++serial) + '-';
    const url = key => 'url(#' + id + key + ')';
    const path = (d, fill, extra = '') => '<path d="' + d + '" fill="' + fill + '" ' + extra + '/>';
    const ellipse = (cx, cy, rx, ry, fill, extra = '') =>
      `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
    const group = (t, content) => `<g transform="${t}">${content}</g>`;
    const line = (d, color, width, opacity = 1) =>
      path(d, 'none', `stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}"`);
    const rotate = (a, x, y) => `transform="rotate(${a} ${x} ${y})"`;
    const stops = list => list.map(([offset, color, alpha = 1]) =>
      `<stop offset="${offset}" stop-color="${color}" stop-opacity="${alpha}"/>`).join('');
    const radial = (key, x, y, radius, colors) =>
      `<radialGradient id="${id + key}" cx="${x}%" cy="${y}%" r="${radius}%">${stops(colors)}</radialGradient>`;
    const vertical = (key, colors) =>
      `<linearGradient id="${id + key}" x1="0" x2="0" y1="0" y2="1">${stops(colors)}</linearGradient>`;
    const defs = [
      radial('head', 37, 17, 83, [[0,'#ffff94'],[.33,'#fff64b'],[.62,'#ffe12d'],[.88,'#ffc01b'],[1,'#ffb224']]),
      radial('body', 43, 40, 62, [[0,'#fff880'],[.45,'#ffed3b'],[.83,'#ffca19'],[1,'#f99e16']]),
      radial('wing', 41, 22, 79, [[0,'#fff884'],[.35,'#ffea38'],[.78,'#ffc61a'],[1,'#ed9611']]),
      radial('curl', 30, 12, 88, [[0,'#ffff91'],[.32,'#fff344'],[.68,'#ffda17'],[1,'#f5a00c']]),
      radial('gold', 64, 21, 84, [[0,'#fff964'],[.4,'#ffe123'],[.88,'#f8ac13'],[1,'#eb8514']]),
      radial('glow', 50, 50, 50, [[0,'white',.8],[.66,'white',.27],[1,'white',0]]),
      radial('cheek', 50, 50, 50, [[0,'#ff8040',.72],[.64,'#ff8641',.42],[1,'#ff9b37',0]]),
      radial('eye', 40, 78, 80, [[0,'#69351d'],[.27,'#3e2019'],[.62,'#20141a'],[1,'#301d1c']]),
      vertical('bill', [[0,'#ff8e27'],[.49,'#ff7626'],[.88,'#f64a16'],[1,'#d63712']]),
      vertical('chin', [[0,'#c63710'],[.56,'#fc5c1e'],[1,'#f34513']]),
      vertical('pink', [[0,'#ffcdf2'],[.4,'#ff88d9'],[.84,'#eb57bc'],[1,'#c83a96']]),
      vertical('shade', [[0,'#b2540b',.42],[1,'#de7702',0]]),
      radial('shell',36,27,79,[[0,'#fff'],[.51,'#fff9e8'],[.83,'#f3d9b8'],[1,'#e1ba91']]),
      radial('foot',50,21,79,[[0,'#ffb239'],[.7,'#ff7925'],[1,'#e5480e']]),
      `<clipPath id="${id}lid"><ellipse rx="20" ry="27"/></clipPath>`
    ].join('');
    style = Number(style);
    if (!Number.isInteger(style) || style < 0 || style > 5) style = 0;
    const egg = stage === 'egg', baby = stage === 'baby', adult = stage === 'grown';
    const strong = adult && !style, happy = look === 'happy', think = look === 'think';
    const side = look === 'left' ? -1 : look === 'right' ? 1 : think ? 1 : 0;
    const down = look === 'down';
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const motion = (type, values, times, duration) => still ? '' :
      `<animateTransform attributeName="transform" type="${type}" values="${values}" keyTimes="${times}" dur="${duration}s" repeatCount="indefinite"/>`;
    const cocoa = '#371c18', white = '#fff';
    const shine = (x,y,w,h,angle = 0) => ellipse(x,y,w,h,url('glow'),rotate(angle,x,y));
    const gleam = (x,y,w,h,angle = 0) => ellipse(x,y,w,h,'#fff9',rotate(angle,x,y));
    const mirror = content => content + group('translate(320 0) scale(-1 1)',content);

    function eye(sign) {
      const wink = happy ? line('M-18 5 Q-2 -15 17 4',cocoa,9) +
        line('M-15 2 Q-6 -5 0 -4','#95634b',2,.6) : '';
      const offset = (think ? 6 : 9) * side;
      const rise = down ? 12 : think ? -10 : 0;
      const ball = ellipse(0,0,20,27,'#fff8ea') +
        `<g clip-path="${url('lid')}">` +
          group(`translate(${offset} ${rise})`,
            ellipse(0,0,20.5,27.5,url('eye')) +
            ellipse(0,-5,16.5,20,'#160e13') +
            ellipse(-6,-12,6.6,5.2,white,rotate(-24,-6,-12)) +
            ellipse(7,-6,2.4,2.4,'#fffef3') +
            line('M-9 17 Q0 25 10 16','#ffbd76',2.4,.48)) +
        '</g>';
      const lashes = style && !egg ? group(`scale(${sign} 1)`,
        path(happy ? 'M11 0 Q21 3 26 -6 Q27 5 17 7Z' :
        'M12 -18 Q23 -11 31 -21 Q31 -10 19 -8 Q28 -7 32 -10 Q29 -2 17 -2Z',cocoa)) : '';
      const brow = think ? line(sign < 0 ? 'M-17 -33 Q-10 -44 5 -40' : 'M-9 -34 Q0 -33 12 -38','#9b5815',4) : '';
      return group(`translate(${sign*47} 0)`, brow + '<g>' +
        (happy ? '' : motion('scale','1 1;1 1;1 .07;1 1;1 1','0;.69;.714;.74;1',4.35)) +
        (wink || ball) + lashes + '</g>');
    }
    function beak() {
      const lower = happy ?
        path('M-31 6C-28 41 28 41 31 6Z',url('chin')) +
        path('M-27 5C-21 34 21 34 27 5Z','#8a2719') +
        path('M-15 19Q-2 11 15 19Q1 28-15 19','#ff7b76') :
        path('M-29 5C-26 24 26 24 29 5Z',url('chin'));
      return lower + path('M-31 0C-17-2-13-15-3-15C10-15 10-5 30 0C39 2 37 10 28 10C10 10-7 8-27 10C-36 11-40 3-31 0Z',url('bill')) +
        path('M-31 6Q-8 3 27 7Q6 5-31 6Z','#ffb765') +
        gleam(-6,-10,4,2,-23)+gleam(-17,2,7,1.4,-12)+
        ellipse(-7,-3,1.5,1.1,'#be4818')+ellipse(6,-3,1.5,1.1,'#be4818');
    }
    function face() {
      return group(`translate(${160+side*(think?4:14)} ${(baby?150:147)+(down?13:think?-4:0)})`,
        ellipse(-64,23,23,13,url('cheek')) + ellipse(64,23,23,13,url('cheek')) +
        eye(-1)+eye(1)+group(`translate(${side*4} ${down?35:29}) scale(${baby?.83:.92})`,beak()));
    }

    const tie = group('rotate(-10)',path('M-23 0Q-25-10-12-10H16Q27-9 25 2L22 7Q0 16-21 9Z',url('pink')) +
      line('M-15 -4L-6 -5',white,3,.77) + path('M-25 7Q-17 1 17 2Q31 3 24 15Q4 20-23 16Q-30 13-25 7',url('pink')) +
      gleam(-11,8,7,2,-9));
    const bun = path('M-31 6C-40-18-14-38 8-31C38-24 45 12 20 24Q-12 41-31 6',url('curl'))+
      line('M-22 8C-35-16 0-35 17-12C27 3 9 20-2 8Q-12-2-1-8','#ed9815',4,.5) +
      line('M-20-10Q-12-24 3-21',white,4,.65)+shine(-10,-16,11,7,-24);
    const swept = path('M183 78C138 36 56 65 44 131Q86 111 120 108Q154 103 183 78Z',url('shade'))+
      path('M179 74C139 28 62 57 42 110C36 127 45 143 50 146C65 105 145 131 179 74Z',url('curl'))+
      path('M58 120Q74 76 147 73Q87 83 58 120','#efa70f')+
      shine(96,76,23,10,-23)+gleam(91,75,11,3,-23);
    let hairBack = '', hairFront = '';
    if (style === 1) {
      hairBack = path('M191 62C200 0 278 5 279 81C280 119 277 151 296 163Q241 158 236 94Q230 65 208 74Z',url('gold')) +
        shine(241,36,22,10,31)+group('translate(207 58) rotate(23)',tie);
      hairFront = swept;
    } else if (style === 2) {
      hairBack = path('M150 48C31 51 49 146 25 190Q53 229 108 199L228 196Q274 216 300 181C266 147 294 44 150 48Z',url('gold'));
      hairFront = path('M170 58Q255 34 273 132Q217 122 170 58',url('curl')) +
        path('M205 61Q151 127 45 154C37 98 99 23 205 61',url('curl'))+
        line('M74 106Q102 71 161 68','#f5b11c',5,.72)+shine(118,70,30,9,-18)+gleam(126,65,11,3,-14);
    } else if (style === 3) {
      hairBack = path('M147 69C97 21 147 -11 191 20C208 33 205 52 179 67Q178 41 164 40Q155 40 158 61Z',url('curl'))+
        shine(147,24,17,9,-22)+group('translate(159 51)',tie);
    } else if (style === 4) {
      hairFront = path('M63 122C25 70 84 54 127 59C167 35 189 48 198 30Q215 51 202 78Q231 65 250 100Q206 102 186 91Q126 83 63 122',url('shade'))+
        path('M58 120C18 62 82 43 128 55C155 46 189 44 197 26Q214 53 198 86Q232 58 256 105C215 91 199 114 179 85Q98 62 58 120',url('curl'))+
        path('M64 100Q84 47 157 65Q87 61 64 100', '#ef9d15')+
        shine(102,63,22,8,-14)+gleam(173,57,14,4,-21);
    } else if (style === 5) {
      hairBack = mirror(group('translate(86 61) rotate(-17)',bun)+group('translate(103 84) rotate(-34)',tie));
      hairFront = path('M161 67Q121 30 78 79Q160 61 171 108Q196 74 245 115Q225 42 161 67',url('curl'))+
        shine(133,63,16,6,-13);
    } else {
      hairFront = '<g>'+motion('rotate','0 161 69;3 161 69;0 161 69','0;.5;1',3.3) +
        path('M132 70Q155 28 203 45Q193 49 182 59Q203 57 214 73Q191 69 175 79Q157 89 132 70',url('curl'))+
        path('M145 65Q165 47 186 48Q160 53 145 65','#fffca9')+
        gleam(161,54,10,2.5,-22)+'</g>';
    }
    const headShape = 'M55 150C55 93 100 59 159 59C218 59 265 98 265 150C265 202 224 220 159 220C94 220 55 201 55 150Z';
    const head = group(`rotate(${think?-9:happy?4:side*3} 160 185)`,
      hairBack+path(headShape,url('head'))+
      shine(116,93,35,22,-29)+gleam(108,89,13,6,-30) +
      line('M234 94Q253 113 254 144','#fff9bd',4,.53)+hairFront+face());
    const feet = mirror(path('M95 276Q106 273 140 280Q160 306 124 305Q104 305 88 300Q78 295 95 276',url('foot'))+gleam(103,291,8,2,-14));
    const torso = path('M82 242C82 213 99 180 160 180C217 180 238 213 238 242C238 281 221 296 160 296C99 296 82 281 82 242',url('body'))+
      path('M84 213Q160 194 236 213Q227 244 160 248Q93 243 84 213',url('shade')) +
      shine(138,246,33,16,-14);
    const chest = mirror(path('M160 214Q122 198 88 204C60 258 117 258 152 249Q162 243 160 214',url('wing'))+
      path('M158 249Q126 249 119 257Q125 272 157 265Z',url('wing'))+
      path('M158 267Q130 264 126 271Q139 281 157 278Z',url('wing'))+gleam(115,224,12,3,-12));
    function arm(which) {
      const lifted = happy || (side === which && !think);
      const muscle = path('M92 204Q75 172 49 201Q36 220 50 237Q44 253 67 276Q79 282 76 251Q84 238 98 226Z',url('wing'))+
        shine(65,205,15,10,-32)+line('M52 237Q65 243 79 233','#e8880e',3,.34);
      const flipper = path('M98 206C78 184 45 235 59 262Q71 281 99 226Q104 214 98 206',url('wing'))+
        shine(79,222,15,7,-54)+gleam(76,224,7,2,-55);
      const content = lifted ? path('M88 208C70 197 62 151 33 155Q10 169 44 216Q63 243 86 236Q105 228 88 208',url('wing'))+
        shine(44,176,15,8,49)+gleam(40,172,8,3,50) : strong ? muscle : flipper;
      return group(which === 1 ? 'translate(320 0) scale(-1 1)' : 'translate(0 0)',
        '<g>'+(lifted ? motion('rotate','0 87 221;10 87 221;0 87 221','0;.5;1',1.25) : '')+content+'</g>');
    }
    const pondering = path('M229 225C214 221 198 190 174 193C157 193 159 210 172 225C199 256 233 253 229 225',url('wing'))+shine(182,204,13,6,25);
    const body = feet+torso+(strong?chest:'')+(think?'':arm(1))+arm(-1);
    const size = baby ? .82 : adult ? 1 : .93;
    const figure = group(`translate(160 303) scale(${size}) translate(-160 -303)`,
      group(baby ? 'translate(160 294) scale(.91 .86) translate(-160 -294)' : 'translate(0 0)',body) +
      group(baby ? 'translate(160 219) scale(1.09) translate(-160 -219)' : 'translate(0 0)',head) +
      (think ? pondering : ''));
    const shell = egg ? group(`rotate(${side*8} 160 274)`,
      path('M77 213C77 159 112 83 160 83C208 83 243 159 243 213C243 272 209 296 160 296C111 296 77 272 77 213Z',url('shell'))+
      shine(129,125,22,10,-38)+ellipse(174,122,11,8,'#ffdea3',rotate(22,174,122))+
      ellipse(197,143,6,5,'#ffdea3')+
      path('M87 174L115 158L130 169L154 148L170 164L202 155L212 174L232 168L239 215L220 233L188 224L167 240L147 221L111 235L104 214L82 222Z',url('head'))+
      group('translate(41 80) scale(.74)',face())+
      ellipse(121,260,11,9,'#f8cb8f')+ellipse(146,267,5,5,'#f8cb8f')+
      line('M203 231L199 249L205 256L194 272','#ce9c63',2.5)) : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 320 320" aria-hidden="true" focusable="false"><defs>${defs}</defs>${egg?shell:figure}</svg>`;
  }
  window.Duck = Object.freeze({svg});
})();
