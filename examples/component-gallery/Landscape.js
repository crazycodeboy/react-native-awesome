import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

// A vector illustration for the pager and list thumbnails. No network requests.
export default function Landscape({ index, width = '100%', height = 152 }) {
  const [sky, horizon, ridge, foothills, foreground] = [
    ['#453EA4', '#FF9773', '#92528D', '#502E78', '#201C4D'],
    ['#0879A8', '#B6F6D1', '#3798A3', '#196880', '#0C3650'],
    ['#E4624A', '#FFE299', '#DD764B', '#9D3F40', '#502442'],
  ][index];
  const id = 'sky' + index;
  return (
    <Svg width={width} height={height} viewBox="0 0 320 152" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={sky} />
          <Stop offset="1" stopColor={horizon} />
        </LinearGradient>
      </Defs>
      <Rect width="320" height="152" fill={'url(#' + id + ')'} />
      <Circle cx={index === 1 ? 92 : 214} cy="65" r="32" fill="#FFF4C2" />
      <Path d="M0 100L43 67 79 85 148 42 196 84 244 66 320 92V152H0Z" fill={ridge} />
      <Path d="M118 61L148 42 171 62 148 54 139 59 138 54Z" fill="#FFF4DD" />
      <Path d="M0 68Q47 76 93 112Q167 126 238 90L285 52 320 44V152H0Z" fill={foothills} />
      <Path d="M0 110H320V152H0Z" fill={horizon} />
      <Path d="M104 116H228M72 124H165M174 130H253M134 140H194" stroke="white" opacity=".55" strokeWidth="2" />
      <Path d="M0 87L42 99 91 127 160 152H0ZM320 78L261 121 188 152H320Z" fill={foreground} />
      {[24, 46, 71, 268, 284, 310].map((x, i) => {
        const y = [62, 81, 98, 91, 69, 49][i];
        return <Path key={x} fill={foreground} d={`M${x} ${y}l-9 28h5l-10 17h28l-10 -17h5Z M${x-2} ${y+40}h4v25h-4Z`} />;
      })}
    </Svg>
  );
}
