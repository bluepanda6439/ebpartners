import { useId } from "react";

type MarkColors = {
  letters?: string;
  gold?: string;
};

type EbMarkProps = MarkColors & {
  className?: string;
  title?: string;
};

/** Złoto i biel z oryginalnych plików logo (public/loga/*.png). */
export const brandGold = "#D4A94A";

/**
 * Kształty znaku odrysowane z public/loga/logo-green.png (współrzędne w pikselach
 * tego pliku), żeby wektor był zgodny z logo na wizytówkach i teczkach.
 */
function MarkShapes({ letters, gold }: Required<MarkColors>) {
  const id = useId().replace(/:/g, "");
  const clipId = `eb-shield-${id}`;
  const maskId = `eb-globe-${id}`;
  const bPath =
    "M616,612.5 H759 A97,97 0 0 1 759,806.5 H771 A102,102 0 0 1 771,1010.5 H636.5 V657 M653,806.5 H759";

  return (
    <>
      <defs>
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <path d="M0,0 H653 V600 H614 V1200 H0 Z" />
        </clipPath>
        {/* linie globusa kończą się ok. 22 px od litery B, pod skosem jak w oryginale */}
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1300" height="1300">
          <rect width="1300" height="1300" fill="#fff" />
          <path d={bPath} fill="none" stroke="#000" strokeWidth="78" />
        </mask>
      </defs>

      {/* tarcza: ukośna góra, pion po lewej, łuk do dołu */}
      <path
        d="M690,225 L297,367.6 V690 C297,880 430,990 650,1078"
        fill="none"
        stroke={gold}
        strokeWidth="25"
        strokeMiterlimit="8"
        clipPath={`url(#${clipId})`}
      />
      <path d="M600,270 L653,240 V270 H600 Z" fill={gold} />

      {/* globus */}
      <g mask={`url(#${maskId})`}>
        <g fill="none" stroke={gold} strokeWidth="10">
          <path d="M647,258 L653,258 C868.5,255.3 1057.8,445.1 1049.5,660 C1050.4,784.9 990.4,905.6 895,985 L883,995" />
          <path d="M647,260 L653,260 C837.5,260.9 963.5,449.2 969.5,620 C977.1,718.6 953.7,817.4 911,906 L893.6,942" />
          <path d="M647,262 L653,262 C784,296.2 810.7,469.8 818,585 L819.9,615" />
        </g>
        <g fill={gold}>
          <path d="M672,426 H984 L990,436 H672 Z" />
          <path d="M850,642 H1054 V651 H850 Z" />
          <path d="M860,839 H1015 L1011,848 H860 Z" />
        </g>
      </g>

      {/* litery: I, E, B */}
      <g fill="none" stroke={letters} strokeWidth="34">
        <path d="M636.5,266 V571" />
        <path d="M578,439.5 H393 V763 A43,43 0 0 0 436,806.5 H578 M393,612.5 H578" />
        <path d={bPath} />
      </g>
    </>
  );
}

/** Sam znak: połowa tarczy, połowa globusa i litery E|B. */
export function EbMark({
  className = "",
  letters = "#FFFFFF",
  gold = brandGold,
  title,
}: EbMarkProps) {
  return (
    <svg
      viewBox="280 218 780 862"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <MarkShapes letters={letters} gold={gold} />
    </svg>
  );
}

type EbLogoProps = MarkColors & {
  className?: string;
  /** Klasa wysokości całego logo, np. "h-12 w-auto". */
  markClassName?: string;
  textColor?: string;
};

/**
 * Pełne logo jak w public/loga/logo-na-strone.png: znak + „E & B”,
 * krótka złota kreska i „PARTNERS”.
 */
export function EbLogo({
  className = "",
  markClassName = "h-12 w-auto",
  letters = "#FFFFFF",
  gold = brandGold,
  textColor = "#FFFFFF",
}: EbLogoProps) {
  return (
    <span className={`inline-flex ${className}`}>
      <svg viewBox="40 30 1090 465" className={markClassName} aria-hidden="true">
        <svg x="48" y="40" width="406" height="445" viewBox="285 224 769 849">
          <MarkShapes letters={letters} gold={gold} />
        </svg>
        {/* napis: Montserrat (licencja OFL) zamieniony na krzywe, więc nie zależy od fontów */}
        <g fill={textColor}>
          <path d="M532 319V136H657.5V152.7H551.3V302.3H661.4V319ZM549.3 234.3V217.8H646V234.3Z M880.5 321.9 779.6 218.1Q770.4 208.4 765.1 201.2Q759.7 194 757.6 187.5Q755.5 181 755.5 173.6Q755.5 161.9 761.2 153.1Q766.8 144.4 777.2 139.5Q787.7 134.7 801.8 134.7Q814.6 134.7 824.2 139Q833.7 143.3 839.1 151.4Q844.4 159.5 844.4 171Q844.4 181 839.6 189.6Q834.8 198.2 823.8 206.5Q812.8 214.7 794 224.9Q777.5 234 768 241.6Q758.4 249.2 754.5 256.4Q750.6 263.6 750.6 272.2Q750.6 282.1 756.2 289.6Q761.8 297 771.9 301.1Q781.9 305.1 795 305.1Q813.3 305.1 827.7 297.6Q842.1 290 851.9 274.6Q861.7 259.1 866.1 235.9L881 240.6Q876.1 266.7 864 284.5Q852 302.3 834.2 311.4Q816.5 320.6 794 320.6Q776.2 320.6 762.3 314.7Q748.5 308.8 740.5 298.3Q732.5 287.9 732.5 274Q732.5 262.3 737.8 252.5Q743 242.7 754.6 233.1Q766.3 223.6 785.6 213.1Q802.1 204 811.4 197.3Q820.6 190.6 824.6 184.5Q828.5 178.4 828.5 171.3Q828.5 161.1 821.6 154.8Q814.6 148.5 801.8 148.5Q788 148.5 780.4 155.5Q772.8 162.4 772.8 173.4Q772.8 178.9 774.5 183.8Q776.2 188.8 781 194.8Q785.9 200.8 794.5 210L891.2 309.6Z M967.1 319V136H1046Q1076.6 136 1093.5 148.3Q1110.3 160.6 1110.3 183.1Q1110.3 198 1103.4 208.2Q1096.5 218.3 1084.6 223.6Q1072.7 228.8 1058.6 228.8L1063 222.5Q1080.5 222.5 1093.2 227.9Q1105.9 233.3 1112.9 243.8Q1120 254.4 1120 270.1Q1120 293.4 1102.9 306.2Q1085.8 319 1051.2 319ZM986.4 303.1H1051Q1075 303.1 1087.8 294.8Q1100.7 286.6 1100.7 268.5Q1100.7 250.8 1087.8 242.5Q1075 234.3 1051 234.3H984.3V218.3H1044.7Q1066.7 218.3 1078.8 210Q1091 201.6 1091 185.1Q1091 168.4 1078.8 160.2Q1066.7 151.9 1044.7 151.9H986.4Z" />
          <path d="M533 449V398H552.9Q559.6 398 564.3 400.1Q569.1 402.2 571.6 406.2Q574.2 410.2 574.2 415.8Q574.2 421.3 571.6 425.3Q569.1 429.3 564.3 431.4Q559.6 433.6 552.9 433.6H537L540.3 430.1V449ZM540.3 430.9 537 427.2H552.7Q559.7 427.2 563.3 424.2Q566.9 421.2 566.9 415.8Q566.9 410.3 563.3 407.3Q559.7 404.3 552.7 404.3H537L540.3 400.7Z M603.7 449 626.8 398H634L657.2 449H649.5L628.9 402.1H631.8L611.2 449ZM613.5 436.2 615.5 430.4H644.2L646.3 436.2Z M690.6 449V398H710.5Q720.4 398 726.1 402.7Q731.8 407.4 731.8 415.8Q731.8 421.3 729.2 425.3Q726.7 429.3 721.9 431.4Q717.2 433.5 710.5 433.5H694.6L697.9 430.1V449ZM724.7 449 711.7 430.5H719.5L732.6 449ZM697.9 430.9 694.6 427.3H710.3Q717.3 427.3 720.9 424.3Q724.5 421.2 724.5 415.8Q724.5 410.3 720.9 407.3Q717.3 404.3 710.3 404.3H694.6L697.9 400.7Z M779.5 449V404.3H762V398H804.2V404.3H786.7V449Z M838 449V398H843.9L877.7 439.9H874.5V398H881.8V449H875.9L842.1 407.1H845.3V449Z M923 449V398H959V404.3H930.2V442.7H960V449ZM929.6 426.2V420H955.8V426.2Z M997.6 449V398H1017.5Q1027.4 398 1033.1 402.7Q1038.8 407.4 1038.8 415.8Q1038.8 421.3 1036.2 425.3Q1033.7 429.3 1028.9 431.4Q1024.2 433.5 1017.5 433.5H1001.6L1004.9 430.1V449ZM1031.7 449 1018.7 430.5H1026.5L1039.6 449ZM1004.9 430.9 1001.6 427.3H1017.3Q1024.3 427.3 1027.9 424.3Q1031.5 421.2 1031.5 415.8Q1031.5 410.3 1027.9 407.3Q1024.3 404.3 1017.3 404.3H1001.6L1004.9 400.7Z M1091.3 449.6Q1085.4 449.6 1080.1 447.8Q1074.8 446 1071.7 443.2L1074.4 437.5Q1077.3 440 1081.9 441.7Q1086.4 443.4 1091.3 443.4Q1095.7 443.4 1098.5 442.4Q1101.2 441.4 1102.5 439.6Q1103.9 437.8 1103.9 435.5Q1103.9 432.9 1102.1 431.3Q1100.4 429.7 1097.7 428.7Q1095 427.7 1091.7 427Q1088.4 426.3 1085.1 425.3Q1081.8 424.3 1079.1 422.8Q1076.3 421.2 1074.6 418.7Q1073 416.1 1073 412Q1073 408.1 1075 404.7Q1077.1 401.4 1081.5 399.4Q1085.8 397.4 1092.5 397.4Q1096.9 397.4 1101.3 398.6Q1105.7 399.7 1108.9 401.9L1106.5 407.8Q1103.2 405.6 1099.6 404.6Q1095.9 403.6 1092.5 403.6Q1088.2 403.6 1085.4 404.7Q1082.7 405.8 1081.4 407.6Q1080.1 409.4 1080.1 411.7Q1080.1 414.4 1081.8 416Q1083.5 417.6 1086.3 418.5Q1089 419.5 1092.3 420.3Q1095.6 421 1098.9 422Q1102.2 422.9 1104.9 424.4Q1107.6 426 1109.3 428.5Q1111 431.1 1111 435.1Q1111 438.9 1108.9 442.3Q1106.8 445.6 1102.4 447.6Q1098 449.6 1091.3 449.6Z" />
        </g>
        <rect x="763" y="358" width="116" height="5" fill={gold} />
      </svg>
    </span>
  );
}
