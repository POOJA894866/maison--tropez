"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import mapData from './content.json';

const RestaurantMap = dynamic(() => import('./RestaurantMap'), { ssr: false });

const CATEGORY_ICONS = {
  Activities: (
    <svg xmlns="http://www.w3.org/2000/svg" width="26" height="29" viewBox="0 0 26 29" fill="none">
      <mask id="path-1-outside-1_561_714" maskUnits="userSpaceOnUse" x="-0.5" y="-0.5" width="27" height="30" fill="black">
        <rect fill="white" x="-0.5" y="-0.5" width="27" height="30" />
        <path d="M14.14 16.7139C12.263 16.7139 10.8506 16.8283 9.90295 17.057C8.95709 17.2858 8.1336 17.7544 7.43248 18.463L1.70487 24.2514C1.57606 24.3816 1.41918 24.4514 1.23424 24.4607C1.05022 24.47 0.881841 24.4002 0.729105 24.2514C0.576368 24.0971 0.5 23.9311 0.5 23.7535C0.5 23.5759 0.576368 23.4099 0.729105 23.2555L6.44844 17.4755C7.12655 16.7911 7.57556 15.9751 7.79546 15.0276C8.01537 14.0801 8.12578 12.6341 8.1267 10.6898C8.1267 9.4484 8.39905 8.23027 8.94375 7.03539C9.48844 5.84144 10.2599 4.74001 11.2583 3.7311C13.0681 1.90205 15.0435 0.848048 17.1846 0.569088C19.3257 0.290127 21.089 0.855952 22.4747 2.26656C23.865 3.67252 24.4221 5.4574 24.1461 7.62121C23.87 9.78501 22.8299 11.7786 21.0256 13.6021C20.0273 14.611 18.9415 15.3819 17.7684 15.9147C16.5953 16.4475 15.3858 16.7139 14.14 16.7139ZM10.731 14.0638C11.8131 15.1517 13.2742 15.5469 15.1144 15.2494C16.9546 14.9518 18.5993 14.0712 20.0484 12.6076C21.5206 11.1198 22.3961 9.45165 22.6748 7.60308C22.9536 5.7545 22.5612 4.30762 21.4976 3.26245C20.4109 2.18194 18.9719 1.78582 17.1805 2.07408C15.389 2.36234 13.7457 3.24106 12.2506 4.71026C10.8014 6.17573 9.91721 7.82764 9.59794 9.66599C9.27774 11.5053 9.6559 12.9712 10.7324 14.0638M18.4295 27.2768C17.6226 26.4613 17.2191 25.4742 17.2191 24.3156C17.2191 23.157 17.6226 22.1699 18.4295 21.3544C19.2364 20.5389 20.2131 20.1312 21.3596 20.1312C22.506 20.1312 23.4827 20.5389 24.2896 21.3544C25.0965 22.1699 25.5 23.157 25.5 24.3156C25.5 25.4742 25.0965 26.4613 24.2896 27.2768C23.4827 28.0923 22.506 28.5 21.3596 28.5C20.2131 28.5 19.2364 28.0923 18.4295 27.2768ZM23.3083 26.2864C23.8493 25.7397 24.1199 25.0827 24.1199 24.3156C24.1199 23.5485 23.8493 22.892 23.3083 22.3461C22.7673 21.8003 22.1177 21.5269 21.3596 21.526C20.6014 21.5251 19.9513 21.7984 19.4094 22.3461C18.8675 22.8938 18.5974 23.5503 18.5993 24.3156C18.6011 25.0809 18.8711 25.7378 19.4094 26.2864C19.9477 26.8351 20.5977 27.108 21.3596 27.1052C22.1214 27.1024 22.771 26.8295 23.3083 26.2864Z" />
      </mask>
      <path d="M14.14 16.7139C12.263 16.7139 10.8506 16.8283 9.90295 17.057C8.95709 17.2858 8.1336 17.7544 7.43248 18.463L1.70487 24.2514C1.57606 24.3816 1.41918 24.4514 1.23424 24.4607C1.05022 24.47 0.881841 24.4002 0.729105 24.2514C0.576368 24.0971 0.5 23.9311 0.5 23.7535C0.5 23.5759 0.576368 23.4099 0.729105 23.2555L6.44844 17.4755C7.12655 16.7911 7.57556 15.9751 7.79546 15.0276C8.01537 14.0801 8.12578 12.6341 8.1267 10.6898C8.1267 9.4484 8.39905 8.23027 8.94375 7.03539C9.48844 5.84144 10.2599 4.74001 11.2583 3.7311C13.0681 1.90205 15.0435 0.848048 17.1846 0.569088C19.3257 0.290127 21.089 0.855952 22.4747 2.26656C23.865 3.67252 24.4221 5.4574 24.1461 7.62121C23.87 9.78501 22.8299 11.7786 21.0256 13.6021C20.0273 14.611 18.9415 15.3819 17.7684 15.9147C16.5953 16.4475 15.3858 16.7139 14.14 16.7139ZM10.731 14.0638C11.8131 15.1517 13.2742 15.5469 15.1144 15.2494C16.9546 14.9518 18.5993 14.0712 20.0484 12.6076C21.5206 11.1198 22.3961 9.45165 22.6748 7.60308C22.9536 5.7545 22.5612 4.30762 21.4976 3.26245C20.4109 2.18194 18.9719 1.78582 17.1805 2.07408C15.389 2.36234 13.7457 3.24106 12.2506 4.71026C10.8014 6.17573 9.91721 7.82764 9.59794 9.66599C9.27774 11.5053 9.6559 12.9712 10.7324 14.0638M18.4295 27.2768C17.6226 26.4613 17.2191 25.4742 17.2191 24.3156C17.2191 23.157 17.6226 22.1699 18.4295 21.3544C19.2364 20.5389 20.2131 20.1312 21.3596 20.1312C22.506 20.1312 23.4827 20.5389 24.2896 21.3544C25.0965 22.1699 25.5 23.157 25.5 24.3156C25.5 25.4742 25.0965 26.4613 24.2896 27.2768C23.4827 28.0923 22.506 28.5 21.3596 28.5C20.2131 28.5 19.2364 28.0923 18.4295 27.2768ZM23.3083 26.2864C23.8493 25.7397 24.1199 25.0827 24.1199 24.3156C24.1199 23.5485 23.8493 22.892 23.3083 22.3461C22.7673 21.8003 22.1177 21.5269 21.3596 21.526C20.6014 21.5251 19.9513 21.7984 19.4094 22.3461C18.8675 22.8938 18.5974 23.5503 18.5993 24.3156C18.6011 25.0809 18.8711 25.7378 19.4094 26.2864C19.9477 26.8351 20.5977 27.108 21.3596 27.1052C22.1214 27.1024 22.771 26.8295 23.3083 26.2864Z" fill="#5D765D" />
      <path d="M9.90295 17.057L9.78563 16.571L9.78542 16.5711L9.90295 17.057ZM1.23424 24.4607L1.20913 23.9613L1.20901 23.9613L1.23424 24.4607ZM0.729105 24.2514L0.373629 24.6032L0.380222 24.6096L0.729105 24.2514ZM0.729105 23.2555L0.373689 22.9039L0.373689 22.9039L0.729105 23.2555ZM6.44844 17.4755L6.09326 17.1236L6.09302 17.1238L6.44844 17.4755ZM6.44844 17.4755C7.12655 16.7911 7.57556 15.9751 7.79546 15.0276M8.1267 10.6898L8.6267 10.69V10.6898H8.1267ZM8.94375 7.03539L8.48885 6.82786L8.48879 6.82799L8.94375 7.03539ZM22.4747 2.26656L22.118 2.61695L22.1192 2.61813L22.4747 2.26656ZM20.0484 12.6076L20.4037 12.9594L20.4038 12.9593L20.0484 12.6076ZM21.4976 3.26245L21.145 3.61701L21.1471 3.61909L21.4976 3.26245ZM12.2506 4.71026L11.9001 4.35358L11.8951 4.35869L12.2506 4.71026ZM9.59794 9.66599L10.0905 9.75174L10.0906 9.75154L9.59794 9.66599ZM14.14 16.7139V16.2139C12.2527 16.2139 10.7924 16.328 9.78563 16.571L9.90295 17.057L10.0203 17.5431C10.9089 17.3286 12.2733 17.2139 14.14 17.2139V16.7139ZM9.90295 17.057L9.78542 16.5711C8.74704 16.8222 7.8418 17.3385 7.07707 18.1113L7.43248 18.463L7.7879 18.8147C8.4254 18.1704 9.16713 17.7494 10.0205 17.543L9.90295 17.057ZM7.43248 18.463L7.07707 18.1113L1.34945 23.8998L1.70487 24.2514L2.06028 24.6031L7.7879 18.8147L7.43248 18.463ZM1.70487 24.2514L1.34945 23.8998C1.30952 23.9401 1.27093 23.9582 1.20913 23.9613L1.23424 24.4607L1.25935 24.96C1.56743 24.9445 1.84259 24.8231 2.06028 24.6031L1.70487 24.2514ZM1.23424 24.4607L1.20901 23.9613C1.18615 23.9624 1.14825 23.9617 1.07799 23.8933L0.729105 24.2514L0.380222 24.6096C0.615435 24.8387 0.914292 24.9775 1.25947 24.96L1.23424 24.4607ZM0.729105 24.2514L1.08452 23.8998C1.0025 23.8169 1 23.7712 1 23.7535H0.5H0C0 24.091 0.150233 24.3773 0.373689 24.6031L0.729105 24.2514ZM0.729105 24.2514L0.380222 24.6096L0.729105 24.2514ZM0.5 23.7535H1C1 23.7358 1.0025 23.6901 1.08452 23.6072L0.729105 23.2555L0.373689 22.9039C0.150233 23.1297 0 23.416 0 23.7535H0.5ZM0.729105 23.2555L1.08452 23.6072L6.80385 17.8272L6.44844 17.4755L6.09302 17.1238L0.373689 22.9039L0.729105 23.2555ZM6.44844 17.4755L6.80361 17.8274C7.54765 17.0765 8.04187 16.1776 8.28252 15.1406L7.79546 15.0276L7.30841 14.9146C7.10925 15.7727 6.70545 16.5057 6.09326 17.1236L6.44844 17.4755ZM7.79546 15.0276L8.28252 15.1406C8.51581 14.1354 8.62577 12.6426 8.6267 10.69L8.1267 10.6898L7.6267 10.6895C7.62578 12.6257 7.51492 14.0247 7.30841 14.9146L7.79546 15.0276ZM8.1267 10.6898H8.6267C8.6267 9.52406 8.88194 8.3764 9.3987 7.24279L8.94375 7.03539L8.48879 6.82799C7.91616 8.08414 7.6267 9.37273 7.6267 10.6898H8.1267ZM8.94375 7.03539L9.39864 7.24292C9.917 6.10671 10.6534 5.05329 11.6137 4.08279L11.2583 3.7311L10.9028 3.37942C9.86653 4.42673 9.05989 5.57617 8.48885 6.82786L8.94375 7.03539ZM11.2583 3.7311L11.6137 4.08279C13.3608 2.31709 15.2385 1.32688 17.2492 1.0649L17.1846 0.569088L17.12 0.0732782C14.8486 0.369218 12.7754 1.48702 10.9028 3.37942L11.2583 3.7311ZM17.1846 0.569088L17.2492 1.0649C19.2513 0.804041 20.8534 1.32955 22.118 2.61695L22.4747 2.26656L22.8314 1.91618C21.3247 0.382355 19.4 -0.223786 17.12 0.0732782L17.1846 0.569088ZM22.4747 2.26656L22.1192 2.61813C23.3892 3.90246 23.909 5.52864 23.6501 7.55794L24.1461 7.62121L24.6421 7.68448C24.9352 5.38617 24.3408 3.44258 22.8302 1.915L22.4747 2.26656ZM24.1461 7.62121L23.6501 7.55794C23.3903 9.59442 22.4113 11.4908 20.6701 13.2504L21.0256 13.6021L21.381 13.9538C23.2484 12.0665 24.3498 9.9756 24.6421 7.68448L24.1461 7.62121ZM21.0256 13.6021L20.6701 13.2504C19.7103 14.2205 18.674 14.9543 17.5616 15.4595L17.7684 15.9147L17.9752 16.3699C19.2091 15.8095 20.3442 15.0016 21.381 13.9538L21.0256 13.6021ZM17.7684 15.9147L17.5616 15.4595C16.4512 15.9638 15.312 16.2139 14.14 16.2139V16.7139V17.2139C15.4596 17.2139 16.7394 16.9312 17.9752 16.3699L17.7684 15.9147ZM10.731 14.0638L10.3765 14.4164C11.5972 15.6437 13.2335 16.06 15.1942 15.743L15.1144 15.2494L15.0346 14.7558C13.3148 15.0339 12.029 14.6598 11.0856 13.7112L10.731 14.0638ZM15.1144 15.2494L15.1942 15.743C17.1499 15.4267 18.8883 14.49 20.4037 12.9594L20.0484 12.6076L19.6931 12.2558C18.3102 13.6525 16.7593 14.4769 15.0346 14.7558L15.1144 15.2494ZM20.0484 12.6076L20.4038 12.9593C21.9412 11.4056 22.8728 9.64338 23.1693 7.67764L22.6748 7.60308L22.1804 7.52851C21.9193 9.25993 21.1 10.834 19.693 12.2559L20.0484 12.6076ZM22.6748 7.60308L23.1693 7.67764C23.4652 5.71539 23.0549 4.09173 21.848 2.90582L21.4976 3.26245L21.1471 3.61909C22.0675 4.52351 22.4421 5.7936 22.1804 7.52851L22.6748 7.60308ZM21.4976 3.26245L21.8501 2.9079C20.6282 1.69291 19.0174 1.27206 17.101 1.58043L17.1805 2.07408L17.2599 2.56773C18.9264 2.29958 20.1936 2.67097 21.145 3.617L21.4976 3.26245ZM17.1805 2.07408L17.101 1.58043C15.192 1.88762 13.4574 2.82343 11.9001 4.35362L12.2506 4.71026L12.601 5.06689C14.0341 3.6587 15.5861 2.83706 17.2599 2.56773L17.1805 2.07408ZM12.2506 4.71026L11.8951 4.35869C10.382 5.88882 9.44387 7.63103 9.10531 9.58043L9.59794 9.66599L10.0906 9.75154C10.3905 8.02424 11.2209 6.46264 12.6061 5.06182L12.2506 4.71026ZM9.59794 9.66599L9.10534 9.58023C8.76425 11.5396 9.16125 13.1816 10.3763 14.4147L10.7324 14.0638L11.0886 13.7129C10.1506 12.7608 9.79123 11.471 10.0905 9.75174L9.59794 9.66599ZM18.4295 27.2768L18.7849 26.9251C18.0716 26.2042 17.7191 25.344 17.7191 24.3156H17.2191H16.7191C16.7191 25.6044 17.1735 26.7183 18.0741 27.6284L18.4295 27.2768ZM17.2191 24.3156H17.7191C17.7191 23.2872 18.0716 22.427 18.7849 21.7061L18.4295 21.3544L18.0741 21.0028C17.1735 21.9129 16.7191 23.0268 16.7191 24.3156H17.2191ZM18.4295 21.3544L18.7849 21.7061C19.498 20.9855 20.3467 20.6312 21.3596 20.6312V20.1312V19.6312C20.0795 19.6312 18.9749 20.0924 18.0741 21.0028L18.4295 21.3544ZM21.3596 20.1312V20.6312C22.3724 20.6312 23.2211 20.9855 23.9342 21.7061L24.2896 21.3544L24.645 21.0028C23.7443 20.0924 22.6396 19.6312 21.3596 19.6312V20.1312ZM24.2896 21.3544L23.9342 21.7061C24.6475 22.427 25 23.2872 25 24.3156H25.5H26C26 23.0268 25.5456 21.9129 24.645 21.0028L24.2896 21.3544ZM25.5 24.3156H25C25 25.344 24.6475 26.2042 23.9342 26.9251L24.2896 27.2768L24.645 27.6284C25.5456 26.7183 26 25.6044 26 24.3156H25.5ZM24.2896 27.2768L23.9342 26.9251C23.2211 27.6457 22.3724 28 21.3596 28V28.5V29C22.6396 29 23.7443 28.5388 24.645 27.6284L24.2896 27.2768ZM21.3596 28.5V28C20.3467 28 19.498 27.6457 18.7849 26.9251L18.4295 27.2768L18.0741 27.6284C18.9749 28.5388 20.0795 29 21.3596 29V28.5ZM23.3083 26.2864L23.6637 26.6381C24.2971 25.998 24.6199 25.2148 24.6199 24.3156H24.1199H23.6199C23.6199 24.9506 23.4016 25.4813 22.9529 25.9348L23.3083 26.2864ZM24.1199 24.3156H24.6199C24.6199 23.4163 24.2971 22.6334 23.6634 21.9942L23.3083 22.3461L22.9532 22.6981C23.4016 23.1505 23.6199 23.6806 23.6199 24.3156H24.1199ZM23.3083 22.3461L23.6634 21.9942C23.0301 21.3552 22.2535 21.0271 21.3602 21.026L21.3596 21.526L21.3589 22.026C21.9819 22.0268 22.5045 22.2454 22.9532 22.6981L23.3083 22.3461ZM21.3596 21.526L21.3602 21.026C20.4658 21.0249 19.6883 21.3534 19.054 21.9945L19.4094 22.3461L19.7648 22.6978C20.2144 22.2434 20.7369 22.0252 21.3589 22.026L21.3596 21.526ZM19.4094 22.3461L19.054 21.9945C18.4198 22.6353 18.0971 23.4184 18.0993 24.3168L18.5993 24.3156L19.0993 24.3144C19.0977 23.6822 19.3151 23.1523 19.7648 22.6978L19.4094 22.3461ZM18.5993 24.3156L18.0993 24.3168C18.1014 25.2132 18.4233 25.9953 19.0525 26.6366L19.4094 26.2864L19.7663 25.9363C19.319 25.4804 19.1008 24.9485 19.0993 24.3144L18.5993 24.3156ZM19.4094 26.2864L19.0525 26.6366C19.6843 27.2806 20.4633 27.6085 21.3614 27.6052L21.3596 27.1052L21.3577 26.6052C20.7321 26.6075 20.211 26.3896 19.7663 25.9363L19.4094 26.2864ZM21.3596 27.1052L21.3614 27.6052C22.2565 27.6019 23.0332 27.2753 23.6637 26.6381L23.3083 26.2864L22.9529 25.9348C22.5088 26.3836 21.9863 26.6029 21.3577 26.6052L21.3596 27.1052Z" fill="#5D765D" mask="url(#path-1-outside-1_561_714)" />
    </svg>
  ),
  'Places to See': (
    <svg xmlns="http://www.w3.org/2000/svg" width="29" height="28" viewBox="0 0 29 28" fill="none">
      <path d="M17.2884 1.15555C16.5432 0.414793 15.5423 0 14.5 0C13.4577 0 12.4568 0.414793 11.7116 1.15555L1.41665 11.3885C0.968156 11.8345 0.611822 12.367 0.368554 12.9549C0.125287 13.5427 -1.48761e-05 14.174 1.32467e-09 14.8117V24.6821C1.32468e-09 25.5615 0.343727 26.4049 0.955564 27.0267C1.5674 27.6485 2.39723 27.9978 3.2625 27.9978H12.0205C11.4929 27.2806 10.9923 26.5432 10.5198 25.7874H3.2625C2.97408 25.7874 2.69747 25.6709 2.49352 25.4637C2.28958 25.2564 2.175 24.9753 2.175 24.6821V14.8117C2.175 14.1191 2.4505 13.453 2.9377 12.9682L4.2891 11.6257C5.97255 12.7678 7.58785 13.2688 9.1756 13.3234C10.9185 13.3838 12.5382 12.9034 14.0491 12.3242C14.6842 12.0811 15.2743 11.835 15.8499 11.5918C16.7257 11.2234 17.574 10.8683 18.5122 10.5573C19.9651 10.0755 21.4296 9.78663 23.0072 9.93252L26.0623 12.9682C26.5495 13.4545 26.825 14.1176 26.825 14.8117V24.6821C26.825 24.9753 26.7104 25.2564 26.5065 25.4637C26.3025 25.6709 26.0259 25.7874 25.7375 25.7874H18.4803C18.0077 26.5432 17.5071 27.2806 16.9795 27.9978H25.7375C26.6028 27.9978 27.4326 27.6485 28.0444 27.0267C28.6563 26.4049 29 25.5615 29 24.6821V14.8117C29 14.174 28.8747 13.5427 28.6314 12.9549C28.3882 12.367 28.0318 11.8345 27.5834 11.3885L17.2884 1.15555ZM13.2327 2.73529C13.5714 2.39866 14.0263 2.21017 14.5 2.21017C14.9737 2.21017 15.4286 2.39866 15.7673 2.73529L20.8278 7.7648C19.7722 7.88859 18.7789 8.14353 17.8379 8.45594C16.8505 8.78309 15.8311 9.20749 14.8799 9.60538C14.3173 9.84116 13.7779 10.0666 13.2835 10.2567C11.8581 10.802 10.5603 11.1601 9.24955 11.1144C8.21135 11.0775 7.1079 10.7872 5.88555 10.0386L13.2327 2.73529ZM13.4328 27.4541C13.5646 27.6339 13.7382 27.7777 13.9381 27.8726C14.1381 27.9675 14.358 28.0105 14.5783 27.9978C14.7721 27.9858 14.9611 27.9309 15.1319 27.837C15.3027 27.7431 15.4512 27.6124 15.5672 27.4541C15.9254 26.9751 16.3372 26.4004 16.7475 25.7874C17.8104 24.1929 18.85 22.3287 18.85 21.1351C18.85 18.6933 16.9027 16.2087 14.5 16.2087C12.0974 16.2087 10.15 18.6933 10.15 21.1351C10.15 22.3287 11.1897 24.1929 12.2525 25.7874C12.6629 26.4004 13.0747 26.9751 13.4328 27.4541ZM16.675 20.6296C16.675 21.2159 16.4459 21.7781 16.038 22.1927C15.6301 22.6072 15.0768 22.8401 14.5 22.8401C13.9232 22.8401 13.3699 22.6072 12.962 22.1927C12.5542 21.7781 12.325 21.2159 12.325 20.6296C12.325 20.0434 12.5542 19.4812 12.962 19.0666C13.3699 18.6521 13.9232 18.4192 14.5 18.4192C15.0768 18.4192 15.6301 18.6521 16.038 19.0666C16.4459 19.4812 16.675 20.0434 16.675 20.6296ZM16.675 20.6296L16.675 20.6296Z" fill="#5D765D" />
    </svg>
  ),
  'Restaurants & Bars': (
    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="none">
      <path d="M2.59225 1.98389L25.6191 25.0108C26.0561 25.4477 26.3015 26.0403 26.3015 26.6583C26.3015 27.2762 26.0561 27.8688 25.6191 28.3058C25.1821 28.7425 24.5895 28.9879 23.9716 28.9879C23.3538 28.9879 22.7612 28.7425 22.3241 28.3058L16.6991 22.5839C16.331 22.2101 16.1245 21.7066 16.1241 21.182V20.8364C16.1242 20.5715 16.0716 20.3092 15.9695 20.0648C15.8673 19.8204 15.7177 19.5987 15.5291 19.4126L14.8029 18.742C14.5563 18.5145 14.2565 18.3527 13.9311 18.2714C13.6056 18.1902 13.2649 18.1921 12.9404 18.277C12.4286 18.4106 11.8908 18.408 11.3803 18.2695C10.8699 18.1311 10.4045 17.8615 10.0304 17.4876L4.691 12.1476C1.5235 8.98014 0.35788 4.19701 2.59225 1.98389Z" stroke="#5D765D" strokeWidth="2" strokeLinejoin="round" />
      <path d="M23.9995 1L19.1713 5.82812C18.7998 6.19957 18.5051 6.64057 18.304 7.12593C18.103 7.61129 17.9995 8.13151 17.9995 8.65687V9.58562C17.9995 9.71703 17.9736 9.84715 17.9233 9.96855C17.873 10.0899 17.7993 10.2002 17.7063 10.2931L16.9995 11M18.9995 13L19.7063 12.2931C19.7992 12.2002 19.9095 12.1264 20.0309 12.0762C20.1523 12.0259 20.2824 12 20.4138 12H21.3426C21.868 12 22.3882 11.8965 22.8735 11.6954C23.3589 11.4944 23.7999 11.1997 24.1713 10.8281L28.9995 6M26.4995 3.5L21.4995 8.5M11.4995 22L5.26697 28.2675C4.79815 28.7362 4.16238 28.9995 3.49947 28.9995C2.83656 28.9995 2.20079 28.7362 1.73197 28.2675C1.26329 27.7987 1 27.1629 1 26.5C1 25.8371 1.26329 25.2013 1.73197 24.7325L6.99947 19.5" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
};

const parseDetailsToAccordions = (detailsText) => {
  if (!detailsText) return [];
  const blocks = detailsText.split(/\n\s*\n+/);
  return blocks.map((block, index) => {
    const lines = block.split('\n').map(line => line.trim()).filter(Boolean);
    if (lines.length === 0) return null;
    const title = lines[0];
    const details = lines.slice(1).join('\n');
    return {
      title,
      details,
      defaultOpen: index === 0
    };
  }).filter(Boolean);
};

const shouldRenderAsAccordion = (title, detailsText) => {
  if (!detailsText) return false;
  const titleLower = title.toLowerCase();
  if (titleLower.includes('tennis') || titleLower.includes('golf')) return true;
  const blocks = detailsText.split(/\n\s*\n+/);
  return blocks.length > 1;
};

const renderDetailsWithMapLinks = (text, defaultTitle = '') => {
  if (!text) return null;
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  
  const isPhone = (line) => {
    const lower = line.toLowerCase();
    if (lower.startsWith('tel') || lower.startsWith('phone') || lower.startsWith('+')) return true;
    const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\./0-9]{5,}$/;
    return phoneRegex.test(line);
  };

  const addressLines = [];
  const otherLines = [];
  
  lines.forEach(line => {
    if (isPhone(line)) {
      otherLines.push(line);
    } else {
      addressLines.push(line);
    }
  });

  const addressQuery = [...(defaultTitle ? [defaultTitle] : []), ...addressLines].join(' ');
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressQuery)}`;

  return (
    <React.Fragment>
      {addressLines.length > 0 && (
        <a 
          href={mapsUrl} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="map-link"
        >
          {addressLines.map((line, i) => (
            <React.Fragment key={i}>
              {line}{i < addressLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </a>
      )}
      {otherLines.length > 0 && addressLines.length > 0 && <br />}
      {otherLines.map((line, i) => (
        <React.Fragment key={i}>
          {line}{i < otherLines.length - 1 && <br />}
        </React.Fragment>
      ))}
    </React.Fragment>
  );
};

const ActivityAccordion = ({ title, description, details, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="accordion-item" style={{ borderBottom: '1px solid #E5E7EB', marginBottom: '16px' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 0',
          background: 'none',
          border: 'none',
          textAlign: 'left',
          cursor: 'pointer',
          fontFamily: "'Noto Sans', sans-serif",
          fontWeight: '700',
          fontSize: '16px',
          color: '#1a1a1a'
        }}
      >
        <span>{title}</span>
        <svg
          width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s' }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {isOpen && (
        <div style={{ paddingBottom: '24px', color: '#4A4A4A', fontSize: '15px', lineHeight: '1.6' }}>
          {description && <p style={{ marginBottom: '12px' }}>{description}</p>}
          {details && <div style={{ fontWeight: '400' }}>{renderDetailsWithMapLinks(details, title)}</div>}
        </div>
      )}
    </div>
  );
};

const SurroundingsContent = ({ cmsData }) => {
  const [activeFilter, setActiveFilter] = useState('Activities');
  const [activeRestaurantId, setActiveRestaurantId] = useState(mapData.restaurants?.[0]?.id || '');
  const restaurants = mapData.restaurants || [];

  if (!cmsData) return <div className="p-20 text-center">Loading...</div>;

  const scrollToSection = (id) => {
    const sectionId = id.toLowerCase().startsWith('places') ? 'places' :
      id.toLowerCase().startsWith('restaurants') ? 'restaurants' : 'activities';
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setActiveFilter(id);
  };

  const getImageUrl = (img) => {
    if (!img) return null;
    const url = img.url || img.meta?.download_url;
    if (!url) return null;
    return url.startsWith('http') ? url : `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}${url}`;
  };

  const rawActivities = cmsData.activities || [];
  // Filter out duplicates, keeping the LAST one
  const uniqueActivities = rawActivities.reduce((acc, current) => {
    if (!current || !current.title) return acc;
    return acc.filter(item => item.title !== current.title).concat([current]);
  }, []);

  const PREFERRED_ORDER = [
    'tennis',
    'golf',
    'tree',
    'karting',
    'amusement',
    'nautical',
    'sailing',
    'yacht'
  ];

  const activities = [...uniqueActivities].sort((a, b) => {
    const titleA = (a.title || '').toLowerCase();
    const titleB = (b.title || '').toLowerCase();

    let indexA = PREFERRED_ORDER.findIndex(term => titleA.includes(term));
    let indexB = PREFERRED_ORDER.findIndex(term => titleB.includes(term));

    if (indexA === -1) indexA = 99;
    if (indexB === -1) indexB = 99;

    return indexA - indexB;
  });

  // Robust detection for places from multiple possible API paths
  const places = cmsData.places ||
    cmsData.places_to_see ||
    cmsData.surroundings_places ||
    [];

  const restaurantImages = cmsData.restaurant_images || [];

  const getRestaurantImageSrc = (index, fallbackUrl) => {
    const imgObj = restaurantImages[index]?.image;
    const url = getImageUrl(imgObj);
    return url || fallbackUrl;
  };

  return (
    <section className="surroundings-page" id="surroundings" style={{ backgroundColor: '#FFFFFF' }}>
      <style dangerouslySetInnerHTML={{
        __html: `
        .explore-section {
          max-width: 1432px;
          margin: 0 auto;
          padding: 100px 64px;
        }
        .full-bleed-bg {
          position: relative;
        }
        .full-bleed-bg::before {
          content: '';
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100vw;
          background: inherit;
          z-index: -1;
        }
        .explore-title {
          font-family: 'Abyssinica SIL', serif;
          font-size: 48px;
          margin: 0 0 24px -4px;
          padding: 0;
          color: #1a1a1a;
          letter-spacing: -2px;
        }
        .explore-nav {
          display: flex;
          gap: 12px;
          margin-bottom: 104px;
          position: sticky;
          top: 80px;
          z-index: 100;
          padding: 16px 0;
        }
        .nav-button {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 24px;
          border-radius: 6px;
          border: 1px solid #5D765D;
          background: #fff;
          font-family: 'Noto Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: #5D765D;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .nav-button:hover, .nav-button.active {
          background: rgba(93, 118, 93, 0.08);
          border-color: #5D765D;
          color: #5D765D;
        }
        .nav-icon {
          display: flex;
          align-items: center;
        }

        .category-header {
          margin-bottom: 80px;
          position: relative;
        }
        .category-title-wrap {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 24px;
        }
        .category-title {
          font-family: 'Abyssinica SIL', serif;
          font-size: 48px;
          font-weight: 400;
          color: #1a1a1a;
        }
        .category-desc {
          font-family: 'Noto Sans', sans-serif;
          font-size: 18px;
          line-height: 1.6;
          color: #4A4A4A;
          max-width: 660px;
        }
        .decor-triangle {
          position: absolute;
          right: -40px;
          top: -20px;
          opacity: 0.8;
        }

        .experience-item {
          display: flex;
          gap: 80px;
          margin-bottom: 120px;
          align-items: flex-start;
        }
        .experience-item.reverse {
          flex-direction: row-reverse;
        }
        .exp-image-wrap {
          flex: 1.1;
          height: 320px;
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          background: #DAE4D6;
        }
        .exp-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
        }
        .exp-title {
          font-family: 'Abyssinica SIL', serif;
          font-size: 48px;
          font-weight: 400;
          line-height: 1.1;
          margin-bottom: 24px;
          color: #1a1a1a;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .exp-desc {
          font-family: 'Noto Sans', sans-serif;
          font-size: 17px;
          line-height: 1.7;
          color: #4A4A4A;
          margin-bottom: -4px;
        }

        .places-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }
        .place-card {
          margin-bottom: 80px;
        }
        .place-image {
          height: 480px;
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          margin-bottom: 24px;
        }
        .view-location-btn {
          display: inline-flex;
          align-items: center;
          background: transparent;
          color: #5D765D;
          padding: 8px 16px;
          border-radius: 6px;
          border: 1px solid #5D765D;
          font-family: 'Noto Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          width: fit-content;
          margin-top:20px;
        }
        .view-location-btn:hover {
          background: rgba(93, 118, 93, 0.1);
        }
        .map-link {
          text-decoration: underline;
          text-underline-offset: 4px;
          color: inherit;
          display: block;
          transition: color 0.2s ease;
        }
        .map-link:hover {
          color: #5D765D;
        }
        .category-content {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 64px;
          animation: fadeIn 0.5s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .experience-list {
          display: flex;
          flex-direction: column;
          gap: 2px;
          width: 100%;
          min-height: 200px;
        }

        @media (max-width: 1024px) {
          .experience-item { flex-direction: column !important; gap: 40px; }
          .places-grid { grid-template-columns: 1fr; }
          .explore-title { font-size: 40px; }
        }

        /* Hero Section Styling */
        .surroundings-hero {
          max-width: 1432px;
          margin: 0 auto;
          padding: 112px 64px;
        }
        .sur-hero-label {
          font-family: 'Noto Sans', sans-serif;
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: #1a1a1a;
          margin-bottom: 24px;
          display: block;
        }
        .sur-hero-title {
          font-family: 'Abyssinica SIL', serif;
          font-size: 60px;
          font-weight: 400;
          line-height: 1.15;
          margin-bottom: 32px;
          color: #1a1a1a;
        }
        .sur-hero-desc {
          font-family: 'Noto Sans', sans-serif;
          font-size: 18px;
          line-height: 1.6;
          color: #4A4A4A;
        }

        @media (min-width: 1024px) {
          .surroundings-hero {
            position: relative;
            min-height: 793px;
          }
          .hero-title-section {
            position: absolute;
            top: 112px;
            left: 64px;
            width: calc(50% - 88px);
            z-index: 3;
            opacity: 0;
          }
          .surroundings-hero.visible .hero-title-section {
            animation: slideTitle 0.8s cubic-bezier(0.25, 1, 0.5, 1) 0.1s both;
          }
          .hero-desc-section {
            position: absolute;
            z-index: 2;
            top: 180px;
            left: calc(50% + 24px);
            width: calc(50% - 88px);
            opacity: 0;
          }
          .surroundings-hero.visible .hero-desc-section {
            animation: slideDesc 0.8s cubic-bezier(0.25, 1, 0.5, 1) 0.9s both;
          }
          .hero-image-section {
            position: absolute;
            overflow: hidden;
            background: #DAE4D6;
            z-index: 1;
            top: 112px;
            left: calc(50% + 24px);
            width: calc(50% - 88px);
            height: 420px;
            border-radius: 40px;
          }
          .surroundings-hero.visible .hero-image-section {
            animation: expandHeroImg 1.2s cubic-bezier(0.65, 0, 0.35, 1) 0.3s both;
          }
          @keyframes slideTitle {
            0% {
              transform: translateY(20px);
              opacity: 0;
            }
            100% {
              transform: translateY(0);
              opacity: 1;
            }
          }
          @keyframes slideDesc {
            0% {
              transform: translateY(20px);
              opacity: 0;
            }
            100% {
              transform: translateY(0);
              opacity: 1;
            }
          }
          @keyframes expandHeroImg {
            0% {
              top: 112px;
              left: calc(50% + 24px);
              width: calc(50% - 88px);
              height: 420px;
              border-radius: 40px;
            }
            100% {
              top: 320px;
              left: 64px;
              width: calc(100% - 128px);
              height: 480px;
              border-radius: 16px;
            }
          }
        }

        @media (max-width: 1023px) {
          .surroundings-hero {
            display: flex;
            flex-direction: column;
            gap: 32px;
            padding: 64px 32px;
          }
          .hero-image-section {
            width: 100%;
            height: 480px;
            position: relative;
            border-radius: 16px;
            overflow: hidden;
            background: #DAE4D6;
          }
        }

        /* Restaurants interactive split layout style */
        .restaurants-split-container {
          display: grid;
          grid-template-columns: 1.1fr 1.9fr;
          gap: 40px;
          height: 600px;
          align-items: stretch;
          margin-top: 24px;
        }

        .restaurants-list-panel {
          background-color: #E2ECE0;
          border-right: 1px solid #5D765D;
          padding: 24px;
          overflow-y: auto;
          border-radius: 12px 0 0 12px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          box-shadow: inset -2px 0 8px rgba(0, 0, 0, 0.03);
        }

        /* Custom scrollbar for list panel */
        .restaurants-list-panel::-webkit-scrollbar {
          width: 6px;
        }
        .restaurants-list-panel::-webkit-scrollbar-track {
          background: transparent;
        }
        .restaurants-list-panel::-webkit-scrollbar-thumb {
          background: rgba(93, 118, 93, 0.3);
          border-radius: 4px;
        }
        .restaurants-list-panel::-webkit-scrollbar-thumb:hover {
          background: rgba(93, 118, 93, 0.5);
        }

        .restaurant-item-card {
          padding: 16px;
          border-radius: 8px;
          border: 1px solid transparent;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
          color: #1a1a1a;
          background: transparent;
          text-align: left;
        }

        .restaurant-item-card:hover {
          background: rgba(255, 255, 255, 0.5);
          transform: translateY(-1px);
        }

        .restaurant-item-card.active {
          background: #ffffff;
          border-color: #5D765D;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
        }

        .res-card-title {
          font-family: 'Abyssinica SIL', serif;
          font-size: 20px;
          font-weight: 400;
          color: #1a1a1a;
          margin: 0 0 8px 0;
        }

        .res-card-phone, .res-card-address {
          font-family: 'Noto Sans', sans-serif;
          font-size: 13.5px;
          color: #4A4A4A;
          line-height: 1.5;
          margin-bottom: 4px;
        }

        .res-card-label {
          font-weight: 600;
          color: #1a1a1a;
        }

        .restaurants-map-panel {
          position: relative;
          z-index: 1;
          height: 100%;
          border-radius: 0 12px 12px 0;
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
          border: 1px solid #E5E7EB;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .restaurants-split-container {
            grid-template-columns: 1fr;
            height: auto;
            gap: 24px;
          }
          .restaurants-list-panel {
            height: 380px;
            border-radius: 12px;
            border-right: none;
            border-bottom: 1px solid #5D765D;
          }
          .restaurants-map-panel {
            height: 400px;
            border-radius: 12px;
          }
        }
      `}} />

      {/* Hero Section */}
      <div className="surroundings-hero" data-reveal>
        <div className="hero-title-section">
          <span className="sur-hero-label">Explore the Surroundings</span>
          <h1 className="sur-hero-title">{cmsData.hero_title || 'Beyond the Villa, Saint-Tropez Awaits'}</h1>
        </div>
        <div className="hero-desc-section">
          {cmsData.hero_description && (
            <p className="sur-hero-desc">{cmsData.hero_description}</p>
          )}
          {!cmsData.hero_description && (
            <p className="sur-hero-desc">Explore a handpicked selection of sailing, sports, and exceptional restaurants that define the Saint-Tropez lifestyle.</p>
          )}
        </div>
        <div className="hero-image-section">
          {getImageUrl(cmsData.hero_image) ? (
            <Image
              src={getImageUrl(cmsData.hero_image)}
              alt="Saint-Tropez View"
              fill
              style={{ objectFit: 'cover', objectPosition: 'center 75%' }}
              unoptimized
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">No Hero Image</div>
          )}
        </div>
      </div>

      <div className="explore-section" data-reveal>
        <h1 className="explore-title">Explore</h1>

        <div className="explore-nav full-bleed-bg" style={{ background: '#FFFFFF' }}>
          {Object.keys(CATEGORY_ICONS).map(cat => (
            <button
              key={cat}
              className={`nav-button ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => scrollToSection(cat)}
            >
              <span className="nav-icon">{CATEGORY_ICONS[cat]}</span>
              {cat}
            </button>
          ))}
        </div>

        {/* All sections rendered vertically to match mockup */}

        {/* Activities Section */}
        <div id="activities" className="category-content" style={{ marginBottom: '120px' }}>
          <div className="category-header">
            <div className="category-title-wrap">
              <span style={{ display: 'inline-flex', transform: 'scale(1.3)', transformOrigin: 'left center' }}>
                {CATEGORY_ICONS['Activities']}
              </span>
              <h2 className="category-title">{cmsData.act_heading || 'Activities'}</h2>
            </div>
            <p className="category-desc">
              {cmsData.act_description || 'Enjoy a wide range of premium activities designed for every pace and preference.'}
            </p>
            <div className="decor-triangle">
              <svg width="120" height="120" viewBox="0 0 60 60" fill="none">
                <path d="M60 0H0L60 60V0Z" fill="#DAE4D6" />
              </svg>
            </div>
          </div>

          <div className="experience-list">
            {activities.map((act, i) => {
              const actImg = getImageUrl(act.image);
              const isEven = i % 2 === 0;
              const titleLower = (act.title || '').toLowerCase();
              const isTennis = titleLower.includes('tennis');
              const isGolf = titleLower.includes('golf');
              const isTreeClimbing = titleLower.includes('tree');
              const isKarting = titleLower.includes('karting');
              const isAmusement = titleLower.includes('amusement');
              const isNautical = titleLower.includes('nautical');
              const isSailing = titleLower.includes('sailing');
              const isYacht = titleLower.includes('yacht');

              return (
                <div key={i} className={`experience-item ${!isEven ? 'reverse' : ''}`} data-reveal>
                  <div className="exp-image-wrap">
                    {actImg ? (
                      <Image src={actImg} alt={act.title} fill style={{ objectFit: 'cover' }} unoptimized />
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-300">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                          <circle cx="8.5" cy="8.5" r="1.5" />
                          <polyline points="21 15 16 10 5 21" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="exp-content">
                    <div className="exp-title">
                      {isTennis && (
                        <svg width="32" height="32" viewBox="0 0 28 28" fill="none" style={{ marginRight: '16px' }}>
                          <path d="M25.2571 7.50042C28.8473 13.7176 26.7168 21.6676 20.4996 25.2565C14.2824 28.8454 6.33242 26.7162 2.74351 20.499C-0.845399 14.2818 1.28377 6.33054 7.50099 2.74293C13.7182 -0.844677 21.6682 1.28319 25.2571 7.50042Z" stroke="#1a1a1a" strokeWidth="2" /><path d="M26.2965 18.2131C19.8154 13.921 16.4409 8.07425 16.4981 1.24219M11.5015 26.7558C11.0231 18.9957 7.64868 13.1502 1.70312 9.78486" stroke="#1a1a1a" strokeWidth="2" />
                        </svg>
                      )}
                      {isGolf && (
                        <svg width="24" height="32" viewBox="0 0 20 28" fill="none" style={{ marginRight: '16px' }}>
                          <path d="M15.4545 10.3871C15.4545 10.6551 15.3746 10.917 15.2247 11.1398C15.0749 11.3626 14.8619 11.5363 14.6128 11.6388C14.3636 11.7413 14.0894 11.7682 13.8249 11.7159C13.5604 11.6636 13.3174 11.5346 13.1267 11.3451C12.936 11.1556 12.8061 10.9142 12.7535 10.6514C12.7009 10.3886 12.7279 10.1162 12.8311 9.86862C12.9343 9.62106 13.1091 9.40946 13.3333 9.26059C13.5576 9.11172 13.8212 9.03226 14.0909 9.03226C14.4526 9.03226 14.7994 9.175 15.0551 9.42908C15.3109 9.68316 15.4545 10.0278 15.4545 10.3871ZM10.4545 12.6452C10.1848 12.6452 9.9212 12.7246 9.69695 12.8735C9.4727 13.0224 9.29792 13.234 9.19471 13.4815C9.0915 13.7291 9.0645 14.0015 9.11711 14.2643C9.16973 14.5271 9.2996 14.7685 9.49031 14.958C9.68102 15.1475 9.924 15.2765 10.1885 15.3288C10.453 15.3811 10.7272 15.3543 10.9764 15.2517C11.2256 15.1492 11.4385 14.9755 11.5884 14.7527C11.7382 14.5299 11.8182 14.268 11.8182 14C11.8182 13.6407 11.6745 13.2961 11.4188 13.042C11.1631 12.7879 10.8162 12.6452 10.4545 12.6452ZM20 9.93548C20 11.9005 19.4135 13.8215 18.3147 15.4553C17.2159 17.0892 15.6541 18.3627 13.8268 19.1147C11.9996 19.8667 9.98891 20.0634 8.0491 19.6801C6.10929 19.2967 4.32746 18.3504 2.92894 16.9609C1.53041 15.5714 0.578004 13.8011 0.192152 11.8738C-0.1937 9.9465 0.00433288 7.94881 0.761209 6.13334C1.51809 4.31787 2.79981 2.76616 4.4443 1.67443C6.08879 0.582706 8.02219 0 10 0C12.6512 0.00298825 15.193 1.05072 17.0677 2.91334C18.9425 4.77595 19.997 7.30135 20 9.93548ZM18.1818 9.93548C18.1818 8.32771 17.702 6.75605 16.8029 5.41924C15.9039 4.08242 14.6261 3.0405 13.131 2.42524C11.636 1.80997 9.99093 1.64899 8.40381 1.96265C6.81669 2.27631 5.35883 3.05052 4.21458 4.18739C3.07034 5.32426 2.29109 6.77271 1.9754 8.34959C1.6597 9.92647 1.82173 11.5609 2.44099 13.0463C3.06025 14.5317 4.10894 15.8013 5.45443 16.6945C6.79992 17.5878 8.38179 18.0645 10 18.0645C12.1692 18.0621 14.2489 17.2049 15.7828 15.6809C17.3166 14.157 18.1794 12.0907 18.1818 9.93548ZM14.2205 20.834C12.7273 21.4019 11.3466 21.6774 10 21.6774C8.65341 21.6774 7.27273 21.4019 5.77955 20.834C5.66758 20.7892 5.54775 20.767 5.42704 20.7686C5.30633 20.7703 5.18717 20.7959 5.07651 20.8438C4.96584 20.8917 4.86589 20.961 4.78249 21.0478C4.69908 21.1345 4.6339 21.2368 4.59074 21.3488C4.54757 21.4608 4.5273 21.5803 4.53109 21.7002C4.53488 21.82 4.56266 21.938 4.61282 22.0471C4.66298 22.1562 4.7345 22.2542 4.82322 22.3356C4.91194 22.4169 5.01607 22.4799 5.12955 22.5208C6.39885 23.0156 7.73277 23.3277 9.09091 23.4477V27.0968C9.09091 27.3363 9.18669 27.5661 9.35718 27.7355C9.52767 27.9048 9.7589 28 10 28C10.2411 28 10.4723 27.9048 10.6428 27.7355C10.8133 27.5661 10.9091 27.3363 10.9091 27.0968V23.4477C12.2672 23.3277 13.6012 23.0156 14.8705 22.5208C14.9839 22.4799 15.0881 22.4169 15.1768 22.3356C15.2655 22.2542 15.337 22.1562 15.3872 22.0471C15.4373 21.938 15.4651 21.82 15.4689 21.7002C15.4727 21.5803 15.4524 21.4608 15.4093 21.3488C15.3661 21.2368 15.3009 21.1345 15.2175 21.0478C15.1341 20.961 15.0342 20.8917 14.9235 20.8438C14.8128 20.7959 14.6937 20.7703 14.573 20.7686C14.4523 20.767 14.3324 20.7892 14.2205 20.834Z" fill="#1a1a1a" />
                        </svg>
                      )}
                      {isTreeClimbing && (
                        <svg width="24" height="32" viewBox="0 0 21 30" fill="none" style={{ marginRight: '16px' }}>
                          <path d="M16.552 5.87613C16.9419 5.48495 16.9408 4.85179 16.5497 4.46192C16.1585 4.07205 15.5253 4.07311 15.1355 4.46429L15.8438 5.17021L16.552 5.87613ZM11.5438 9.4846L10.8355 8.77868L10.8354 8.77878L11.5438 9.4846ZM9.02394 10.5319L9.02406 9.53191H9.02394V10.5319ZM4.5625 10.5319V9.53191H4.1473L3.85421 9.82599L4.5625 10.5319ZM2.04381 13.0591L2.752 13.7651L2.7521 13.765L2.04381 13.0591ZM1 15.5874H2V15.5873L1 15.5874ZM0 19.4681C0 20.0204 0.447715 20.4681 1 20.4681C1.55228 20.4681 2 20.0204 2 19.4681H1H0ZM5.5625 13.5106C5.5625 12.9584 5.11478 12.5106 4.5625 12.5106C4.01022 12.5106 3.5625 12.9584 3.5625 13.5106H4.5625H5.5625ZM4.5625 18.9391H3.5625L3.5625 18.9399L4.5625 18.9391ZM8.505 20.5762L9.21313 21.2823L9.21329 21.2821L8.505 20.5762ZM12.5781 16.4894V15.4894H12.1629L11.8698 15.7834L12.5781 16.4894ZM12.875 16.4894L13.77 16.0433L13.494 15.4894H12.875V16.4894ZM13.2265 17.1947L14.1216 16.7488L14.1215 16.7487L13.2265 17.1947ZM17.2526 22.1834C17.7652 22.3891 18.3474 22.1403 18.5531 21.6277C18.7587 21.1151 18.5099 20.5329 17.9974 20.3272L17.625 21.2553L17.2526 22.1834ZM11.0938 21.8487L10.202 22.3012L10.2039 22.305L11.0938 21.8487ZM11.0273 21.7176L10.1322 22.1636L10.1355 22.1701L11.0273 21.7176ZM10.7969 21.2553L11.6912 20.8079L9.90185 21.7013L10.7969 21.2553ZM17.2526 28.7366C17.7652 28.9423 18.3474 28.6935 18.5531 28.1809C18.7587 27.6683 18.51 27.0861 17.9974 26.8804L17.625 27.8085L17.2526 28.7366ZM19 29C19 29.5523 19.4477 30 20 30C20.5523 30 21 29.5523 21 29H20H19ZM20 9.93617H21V9.52294L20.7083 9.23025L20 9.93617ZM17.7395 6.25153C17.3497 5.86035 16.7165 5.85929 16.3253 6.24916C15.9342 6.63902 15.9331 7.27219 16.323 7.66337L17.0312 6.95745L17.7395 6.25153ZM11.802 0.29408C11.4122 -0.0970987 10.779 -0.0981604 10.3878 0.291708C9.99665 0.681577 9.99559 1.31474 10.3855 1.70592L11.0938 1L11.802 0.29408ZM13.3542 4.68464C13.7441 5.07582 14.3772 5.07688 14.7684 4.68701C15.1596 4.29715 15.1607 3.66398 14.7708 3.2728L14.0625 3.97872L13.3542 4.68464ZM8.3125 16.4894C8.3125 17.0416 8.76022 17.4894 9.3125 17.4894C9.86479 17.4894 10.3125 17.0416 10.3125 16.4894H9.3125H8.3125ZM5.98156 8.14894L5.68654 9.10443L5.9641 9.19013L6.24438 9.11378L5.98156 8.14894ZM3.44625 6.03285L4.41271 5.77604L4.4127 5.776L3.44625 6.03285ZM4.92112 3.45566L4.66182 2.48984L4.65576 2.49151L4.92112 3.45566ZM7.4695 4.94502L6.50148 5.19596L6.50284 5.20109L7.4695 4.94502ZM6.32713 8.05481L6.58994 9.01966L6.86756 8.94403L7.06254 8.73243L6.32713 8.05481ZM15.8438 5.17021L15.1355 4.46429L10.8355 8.77868L11.5438 9.4846L12.2521 10.1905L16.552 5.87613L15.8438 5.17021ZM11.5438 9.4846L10.8354 8.77878C10.5973 9.01781 10.3147 9.20722 10.0039 9.33638L10.3877 10.2598L10.7715 11.1832C11.3255 10.953 11.8286 10.6156 12.2522 10.1904L11.5438 9.4846ZM10.3877 10.2598L10.0039 9.33638C9.69318 9.46554 9.36022 9.53195 9.02406 9.53191L9.02394 10.5319L9.02382 11.5319C9.62365 11.532 10.2175 11.4135 10.7715 11.1832L10.3877 10.2598ZM9.02394 10.5319V9.53191H4.5625V10.5319V11.5319H9.02394V10.5319ZM4.5625 10.5319L3.85421 9.82599L1.33552 12.3531L2.04381 13.0591L2.7521 13.765L5.27079 11.2378L4.5625 10.5319ZM2.04381 13.0591L1.33563 12.353C0.91191 12.7781 0.575982 13.2825 0.346874 13.8374L1.2712 14.219L2.19553 14.6006C2.32462 14.2879 2.51377 14.004 2.752 13.7651L2.04381 13.0591ZM1.2712 14.219L0.346874 13.8374C0.11777 14.3924 -7.16448e-05 14.9871 5.96046e-08 15.5875L1 15.5874L2 15.5873C1.99996 15.2486 2.06643 14.9133 2.19553 14.6006L1.2712 14.219ZM1 15.5874H0V19.4681H1H2V15.5874H1ZM4.5625 13.5106H3.5625V18.9391H4.5625H5.5625V13.5106H4.5625ZM4.5625 18.9391L3.5625 18.9399C3.56305 19.595 3.75709 20.2355 4.12048 20.7805L4.95249 20.2257L5.7845 19.671C5.64011 19.4544 5.56272 19.1994 5.5625 18.9382L4.5625 18.9391ZM4.95249 20.2257L4.12048 20.7805C4.4839 21.3255 5.00052 21.7508 5.60546 22.002L5.98896 21.0784L6.37246 20.1549C6.1336 20.0557 5.92887 19.8875 5.7845 19.671L4.95249 20.2257ZM5.98896 21.0784L5.60546 22.002C6.21044 22.2532 6.87624 22.3189 7.51862 22.1907L7.32287 21.21L7.12711 20.2294C6.87384 20.2799 6.61128 20.254 6.37246 20.1549L5.98896 21.0784ZM7.32287 21.21L7.51862 22.1907C8.16098 22.0624 8.75058 21.7461 9.21313 21.2823L8.505 20.5762L7.79687 19.8701C7.61353 20.054 7.3804 20.1788 7.12711 20.2294L7.32287 21.21ZM8.505 20.5762L9.21329 21.2821L13.2864 17.1953L12.5781 16.4894L11.8698 15.7834L7.79671 19.8703L8.505 20.5762ZM12.5781 16.4894V17.4894H12.875V16.4894V15.4894H12.5781V16.4894ZM12.875 16.4894L11.98 16.9354L12.3315 17.6407L13.2265 17.1947L14.1215 16.7487L13.77 16.0433L12.875 16.4894ZM13.2265 17.1947L12.3314 17.6407C13.3614 19.7079 15.1123 21.3247 17.2526 22.1834L17.625 21.2553L17.9974 20.3272C16.313 19.6514 14.9335 18.3784 14.1216 16.7488L13.2265 17.1947ZM11.0938 21.8487L11.9855 21.3962L11.919 21.2651L11.0273 21.7176L10.1355 22.1701L10.202 22.3012L11.0938 21.8487ZM11.0273 21.7176L11.9223 21.2716L11.6919 20.8093L10.7969 21.2553L9.90185 21.7013L10.1322 22.1636L11.0273 21.7176ZM10.7969 21.2553L9.90257 21.7028L10.1994 22.2961L11.0938 21.8487L11.9881 21.4012L11.6912 20.8079L10.7969 21.2553ZM11.0938 21.8487L10.2039 22.305C11.704 25.2302 14.2067 27.5144 17.2526 28.7366L17.625 27.8085L17.9974 26.8804C15.4 25.8382 13.2642 23.8897 11.9836 21.3924L11.0938 21.8487ZM20 29H21V9.93617H20H19V29H20ZM20 9.93617L20.7083 9.23025L17.7395 6.25153L17.0312 6.95745L16.323 7.66337L19.2917 10.6421L20 9.93617ZM11.0938 1L10.3855 1.70592L13.3542 4.68464L14.0625 3.97872L14.7708 3.2728L11.802 0.29408L11.0938 1ZM9.3125 10.5319H8.3125V16.4894H9.3125H10.3125V10.5319H9.3125ZM5.98156 8.14894C6.27659 7.19345 6.27684 7.19353 6.27709 7.1936C6.27716 7.19362 6.27741 7.1937 6.27755 7.19374C6.27784 7.19383 6.2781 7.19391 6.27832 7.19398C6.27878 7.19413 6.2791 7.19423 6.27931 7.19429C6.27972 7.19442 6.27963 7.1944 6.27908 7.19422C6.27796 7.19386 6.27493 7.19289 6.27013 7.19131C6.2605 7.18814 6.24379 7.18253 6.22092 7.17447C6.17504 7.15829 6.10513 7.13251 6.01837 7.09702C5.84292 7.02523 5.60871 6.91783 5.36893 6.77555C4.84248 6.46317 4.50135 6.10961 4.41271 5.77604L3.44625 6.03285L2.47979 6.28966C2.77709 7.40852 3.70362 8.113 4.34834 8.49555C4.69414 8.70074 5.0214 8.85004 5.26101 8.94807C5.38179 8.99749 5.48281 9.0349 5.55599 9.0607C5.59264 9.07362 5.62249 9.08369 5.64453 9.09095C5.65556 9.09458 5.66466 9.09752 5.67169 9.09976C5.67521 9.10088 5.67822 9.10183 5.6807 9.10261C5.68194 9.103 5.68305 9.10334 5.68402 9.10364C5.68451 9.1038 5.68496 9.10394 5.68538 9.10407C5.68559 9.10413 5.68588 9.10422 5.68598 9.10425C5.68626 9.10434 5.68654 9.10443 5.98156 8.14894ZM3.44625 6.03285L4.4127 5.776C4.33729 5.49226 4.37685 5.19022 4.52232 4.93601L3.6544 4.43932L2.78648 3.94262C2.37937 4.654 2.26928 5.49759 2.4798 6.2897L3.44625 6.03285ZM3.6544 4.43932L4.52232 4.93601C4.66773 4.68192 4.90677 4.4968 5.18649 4.41981L4.92112 3.45566L4.65576 2.49151C3.8653 2.70907 3.19365 3.23113 2.78648 3.94262L3.6544 4.43932ZM4.92112 3.45566L5.18042 4.42146C5.31744 4.38467 5.4603 4.37546 5.60082 4.39432L5.73385 3.40321L5.86689 2.4121C5.464 2.35802 5.05443 2.38446 4.66183 2.48986L4.92112 3.45566ZM5.73385 3.40321L5.60082 4.39432C5.74134 4.41318 5.87689 4.45977 5.99968 4.53153L6.50426 3.66816L7.00884 2.8048C6.65788 2.59968 6.26978 2.46618 5.86689 2.4121L5.73385 3.40321ZM6.50426 3.66816L5.99968 4.53153C6.12247 4.60329 6.23012 4.69885 6.31631 4.81286L7.11402 4.20983L7.91174 3.6068C7.66661 3.28253 7.35979 3.00991 7.00884 2.8048L6.50426 3.66816ZM7.11402 4.20983L6.31631 4.81286C6.4025 4.92688 6.46549 5.05707 6.5015 5.19596L7.4695 4.94502L8.4375 4.69408C8.3355 4.3006 8.15687 3.93106 7.91174 3.6068L7.11402 4.20983ZM7.4695 4.94502L6.50284 5.20109C6.59194 5.53743 6.47081 6.01895 6.17008 6.55599C6.03307 6.80065 5.88366 7.01211 5.76749 7.16294C5.71003 7.23754 5.66232 7.29521 5.63063 7.33243C5.61482 7.35099 5.60313 7.36431 5.59635 7.37195C5.59296 7.37577 5.59081 7.37815 5.59 7.37905C5.5896 7.37949 5.58953 7.37957 5.58981 7.37926C5.58995 7.37911 5.59018 7.37886 5.5905 7.37851C5.59065 7.37834 5.59084 7.37814 5.59104 7.37792C5.59114 7.37781 5.59131 7.37763 5.59136 7.37757C5.59153 7.37738 5.59171 7.37719 6.32713 8.05481C7.06254 8.73243 7.06273 8.73222 7.06293 8.73201C7.063 8.73193 7.0632 8.7317 7.06335 8.73154C7.06365 8.73122 7.06397 8.73087 7.06431 8.7305C7.065 8.72975 7.06578 8.7289 7.06665 8.72794C7.06839 8.72603 7.07051 8.72371 7.07298 8.72097C7.07793 8.71551 7.08431 8.70841 7.09201 8.69973C7.10741 8.68238 7.12815 8.65868 7.15335 8.62908C7.20367 8.56999 7.27227 8.48684 7.35197 8.38336C7.51011 8.17805 7.71843 7.88439 7.91511 7.53316C8.28176 6.87841 8.73181 5.80504 8.43616 4.68895L7.4695 4.94502ZM6.32713 8.05481L6.06431 7.08996L5.71875 7.18409L5.98156 9.11378L6.58994 9.01966L6.32713 8.05481Z" fill="#1a1a1a" />
                        </svg>
                      )}
                      {isKarting && (
                        <svg width="32" height="32" viewBox="0 0 29 29" fill="none" style={{ marginRight: '16px' }}>
                          <path d="M14.8535 0.254883C18.5033 0.349469 21.9833 1.8407 24.5713 4.42871C27.2427 7.10009 28.7456 10.7221 28.75 14.5C28.75 17.3184 27.9144 20.0736 26.3486 22.417C24.7828 24.7604 22.5570 26.5865 19.9531 27.665C17.3493 28.7436 14.4840 29.0264 11.7197 28.4766C8.95556 27.9267 6.41669 26.569 4.42383 24.5762C2.43097 22.5833 1.07330 20.0444 0.523438 17.2803C-0.0264007 14.516 0.256417 11.6507 1.33496 9.04688C2.41351 6.44303 4.23961 4.21718 6.58301 2.65137C8.92641 1.08556 11.6816 0.250001 14.5 0.25L14.8535 0.254883ZM14.5 12.2803C12.2811 12.2803 10.0848 12.7271 8.04297 13.5957C6.04270 14.4466 4.23168 15.6854 2.71191 17.2383C2.75709 17.4335 2.80776 17.6266 2.86230 17.8184H9.34668C9.78854 17.8198 10.22 17.9561 10.583 18.208C10.9005 18.4285 11.1529 18.7286 11.3154 19.0771L11.3799 19.2295V19.2305L14.1348 26.5967C14.2541 26.6006 14.3756 26.6025 14.5 26.6025C14.6197 26.6025 14.7392 26.5975 14.8584 26.5938L17.6201 19.2285C17.7752 18.8144 18.0536 18.458 18.417 18.2061C18.7804 17.9541 19.2121 17.8184 19.6543 17.8184H26.1377C26.1922 17.6267 26.2419 17.4334 26.2871 17.2383C24.7674 15.6856 22.9571 14.4465 20.9570 13.5957C18.9152 12.7271 16.7189 12.2803 14.5 12.2803ZM19.6387 19.9727L19.6299 19.9844L17.2695 26.2793C18.9736 25.8753 20.5723 25.1081 21.9541 24.0264L22.2324 23.8027C23.5028 22.7464 24.5433 21.4412 25.2920 19.9688H19.6533C19.6483 19.9687 19.6428 19.9698 19.6387 19.9727ZM3.70508 19.9658C4.50711 21.5435 5.64435 22.9289 7.04004 24.0225C8.42053 25.1041 10.0180 25.8715 11.7207 26.2764L9.36621 19.9814C9.36446 19.9768 9.36054 19.9726 9.35645 19.9697L9.34277 19.9658H3.70508ZM14.5 14.5244C14.9303 14.5244 15.3432 14.6957 15.6475 15C15.9516 15.3043 16.1221 15.7172 16.1221 16.1475C16.1220 16.4682 16.0268 16.7821 15.8486 17.0488C15.6704 17.3154 15.4174 17.5237 15.1211 17.6465C14.8246 17.7693 14.4983 17.8009 14.1836 17.7383C13.8688 17.6757 13.5795 17.5209 13.3525 17.2939C13.1258 17.0671 12.9708 16.7784 12.9082 16.4639C12.8456 16.1492 12.8782 15.8228 13.0010 15.5264C13.1238 15.2299 13.3318 14.9761 13.5986 14.7979C13.8654 14.6196 14.1791 14.5244 14.5 14.5244ZM14.5 2.39746C11.2901 2.39746 8.21212 3.67264 5.94238 5.94238C3.67264 8.21212 2.39746 11.2901 2.39746 14.5C2.39746 14.5332 2.39740 14.5661 2.39746 14.5986C5.76914 11.7248 10.0582 10.1386 14.5 10.1328L14.9326 10.1377C19.2195 10.2424 23.3395 11.8184 26.6016 14.5986C26.6016 14.5661 26.6025 14.5332 26.6025 14.5C26.6025 11.2901 25.3274 8.21212 23.0576 5.94238C20.7879 3.67264 17.7099 2.39746 14.5 2.39746Z" fill="#1a1a1a" />
                        </svg>
                      )}
                      {isAmusement && (
                        <svg width="26" height="32" viewBox="0 0 26 30" fill="none" style={{ marginRight: '16px' }}>
                          <path d="M10.0833 3.54999C10.0833 4.2926 10.3783 5.00478 10.9034 5.52988C11.4285 6.05499 12.1407 6.34998 12.8833 6.34998C13.6259 6.34998 14.3381 6.05499 14.8632 5.52988C15.3883 5.00478 15.6833 4.2926 15.6833 3.54999C15.6833 2.80739 15.3883 2.0952 14.8632 1.5701C14.3381 1.045 13.6259 0.75 12.8833 0.75C12.1407 0.75 11.4285 1.045 10.9034 1.5701C10.3783 2.0952 10.0833 2.80739 10.0833 3.54999ZM19.4167 9.14998C19.4167 9.89258 19.7117 10.6048 20.2368 11.1299C20.7619 11.655 21.4741 11.95 22.2167 11.95C22.9593 11.95 23.6715 11.655 24.1966 11.1299C24.7217 10.6048 25.0167 9.89258 25.0167 9.14998C25.0167 8.40737 24.7217 7.69518 24.1966 7.17008C23.6715 6.64498 22.9593 6.34998 22.2167 6.34998C21.4741 6.34998 20.7619 6.64498 20.2368 7.17008C19.7117 7.69518 19.4167 8.40737 19.4167 9.14998ZM0.75 9.14998C0.75 9.89258 1.045 10.6048 1.5701 11.1299C2.0952 11.655 2.80739 11.95 3.55 11.95C4.29261 11.95 5.0048 11.655 5.5299 11.1299C6.055 10.6048 6.35 9.89258 6.35 9.14998C6.35 8.40737 6.055 7.69518 5.5299 7.17008C5.0048 6.64498 4.29261 6.34998 3.55 6.34998C2.80739 6.34998 2.0952 6.64498 1.5701 7.17008C1.045 7.69518 0.75 8.40737 0.75 9.14998ZM19.4167 18.4833C19.4167 19.2259 19.7117 19.9381 20.2368 20.4632C20.7619 20.9883 21.4741 21.2833 22.2167 21.2833C22.9593 21.2833 23.6715 20.9883 24.1966 20.4632C24.7217 19.9381 25.0167 19.2259 25.0167 18.4833C25.0167 17.7407 24.7217 17.0285 24.1966 16.5034C23.6715 15.9783 22.9593 15.6833 22.2167 15.6833C21.4741 15.6833 20.7619 15.9783 20.2368 16.5034C19.7117 17.0285 19.4167 17.7407 19.4167 18.4833ZM10.0833 13.8166C10.0833 14.5592 10.3783 15.2714 10.9034 15.7965C11.4285 16.3216 12.1407 16.6166 12.8833 16.6166C13.6259 16.6166 14.3381 16.3216 14.8632 15.7965C15.3883 15.2714 15.6833 14.5592 15.6833 13.8166C15.6833 13.074 15.3883 12.3618 14.8632 11.8367C14.3381 11.3116 13.6259 11.0166 12.8833 11.0166C12.1407 11.0166 11.4285 11.3116 10.9034 11.8367C10.3783 12.3618 10.0833 13.074 10.0833 13.8166ZM0.75 18.4833C0.75 19.2259 1.045 19.9381 1.5701 20.4632C2.0952 20.9883 2.80739 21.2833 3.55 21.2833C4.29261 21.2833 5.0048 20.9883 5.5299 20.4632C6.055 19.9381 6.35 19.2259 6.35 18.4833C6.35 17.7407 6.055 17.0285 5.5299 16.5034C5.0048 15.9783 4.29261 15.6833 3.55 15.6833C2.80739 15.6833 2.0952 15.9783 1.5701 16.5034C1.045 17.0285 0.75 17.7407 0.75 18.4833Z" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M20.5036 20.6985C19.3557 21.9708 17.9075 22.9355 16.2912 23.5047M22.9639 11.8493C23.2081 13.1096 23.2153 14.4043 22.985 15.6673M15.6590 3.92969C17.5257 4.45484 19.2057 5.49768 20.5036 6.93626M5.26416 6.93626C6.56277 5.49675 8.24242 4.45436 10.1088 3.92969M2.80389 15.7830C2.55495 14.4836 2.55495 13.1487 2.80389 11.8493M9.47660 23.5047C7.88893 22.9424 6.46286 22.0004 5.32265 20.7607" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M7.89433 27.4261C7.82878 27.5683 7.80005 27.7247 7.81079 27.8809C7.82154 28.0371 7.87141 28.1881 7.95582 28.32C8.04023 28.4519 8.15646 28.5604 8.29381 28.6356C8.43116 28.7108 8.58522 28.7502 8.74180 28.7502H17.0248C17.1814 28.7502 17.3355 28.7108 17.4728 28.6356C17.6102 28.5604 17.7264 28.4519 17.8108 28.32C17.8952 28.1881 17.9451 28.0371 17.9558 27.8809C17.9666 27.7247 17.9378 27.5683 17.8723 27.4261L13.7308 17.1595C13.6561 16.9976 13.5366 16.8605 13.3864 16.7644C13.2362 16.6683 13.0616 16.6172 12.8833 16.6172C12.7050 16.6172 12.5304 16.6683 12.3802 16.7644C12.2301 16.8605 12.1105 16.9976 12.0358 17.1595L7.89433 27.4261Z" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      {isNautical && (
                        <svg width="32" height="32" viewBox="0 0 30 30" fill="none" style={{ marginRight: '16px' }}>
                          <path d="M1 28.6577C1.72038 28.4429 2.38386 28.0705 2.94231 27.5675C3.50077 27.0646 3.94019 26.4438 4.2287 25.75C4.67301 26.7857 5.43249 27.6553 6.39934 28.2352C7.36619 28.8152 8.49127 29.076 9.61489 28.9808C10.7384 29.0754 11.8632 28.814 12.8296 28.2337C13.7961 27.6534 14.5551 26.7836 14.9989 25.7479C15.4431 26.7832 16.2023 27.6525 17.1687 28.2324C18.1351 28.8123 19.2597 29.0734 20.383 28.9787C21.5066 29.0739 22.6317 28.813 23.5985 28.2331C24.5654 27.6531 25.3248 26.7836 25.7691 25.7479C26.0579 26.4418 26.4976 27.0628 27.0565 27.5658C27.6153 28.0687 28.2792 28.441 29 28.6556M1 20.0487C1.71836 19.8298 2.37985 19.4559 2.93775 18.9535C3.49565 18.4511 3.93634 17.8323 4.2287 17.141C5.12963 19.2432 7.4617 20.3718 9.61489 20.3718C13.9213 20.3718 17.1521 17.141 17.1521 13.9146C17.1543 9.60898 14.9989 5.30557 9.61489 7.45728C9.97267 5.30341 12.197 1 18.2298 1C24.2626 1 27.9223 5.30557 28.9978 7.45728" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      {isYacht && (
                        <svg width="32" height="32" viewBox="0 0 29 30" fill="none" style={{ marginRight: '16px' }}>
                          <path d="M10.75 20.1579H4.75L10.75 13.5263M10.75 20.1579V1C18.2455 1 25.75 10.5848 25.75 20.1579H10.75ZM10.75 20.1579V24.5789M20.9883 28.6883L28 24.5789H1L2.5 29H19.8355C20.2413 29.0001 20.6396 28.8924 20.9883 28.6883Z" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      {act.title}
                    </div>
                    <p className="exp-desc">{act.description}</p>
                    {shouldRenderAsAccordion(act.title, act.details) ? (
                      <div className="activity-accordions" style={{ marginTop: '24px' }}>
                        {parseDetailsToAccordions(act.details).map((item, idx) => (
                          <ActivityAccordion
                            key={idx}
                            title={item.title}
                            details={item.details}
                            defaultOpen={item.defaultOpen}
                          />
                        ))}
                      </div>
                    ) : (
                      act.details && (
                        <div style={{ marginTop: '24px', borderTop: '1px solid #E5E7EB', paddingTop: '24px' }}>
                          <p style={{ fontWeight: '700', marginBottom: '8px', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#1a1a1a' }}>{act.title} Details</p>
                          <div style={{ fontSize: '15px', color: '#666', lineHeight: '1.7' }}>
                            {renderDetailsWithMapLinks(act.details, act.title)}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Places to See Section - Sage Background */}
        <div id="places" className="category-content full-bleed-bg" style={{
          background: '#DAE4D6',
          padding: '120px 64px',
          margin: '0 0 120px 0',
          position: 'relative',
          zIndex: 0
        }}>
          <div style={{ position: 'absolute', top: 0, right: 0, zIndex: 0 }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="147" height="147" viewBox="0 0 147 147" fill="none">
              <path d="M0 0H147V147L72.1836 74.8164L0 0Z" fill="#1a1a1a" />
            </svg>
          </div>
          <div style={{ position: 'absolute', bottom: 0, right: 0, zIndex: 0, transform: 'scaleY(-1)' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="147" height="147" viewBox="0 0 147 147" fill="none">
              <path d="M0 0H147V147L72.1836 74.8164L0 0Z" fill="#1a1a1a" />
            </svg>
          </div>

          <div className="category-header" style={{ position: 'relative', zIndex: 1 }}>
            <div className="category-title-wrap">
              <span style={{ display: 'inline-flex', transform: 'scale(1.3)', transformOrigin: 'left center' }}>
                {CATEGORY_ICONS['Places to See']}
              </span>
              <h2 className="category-title">Places to See</h2>
            </div>
            <p className="category-desc" style={{ marginBottom: '80px' }}>
              {cmsData.pts_description || 'Explore a curated selection of must-visit locations, blending culture, natural beauty, and timeless charm.'}
            </p>
          </div>

          <div className="experience-list" style={{ position: 'relative', zIndex: 1 }}>
            {places.map((place, i) => {
              const mainImg = getImageUrl(place.main_image);
              const thumbnails = place.thumbnails || [];
              const isEven = i % 2 === 0;

              return (
                <div key={i} className={`experience-item ${isEven ? 'reverse' : ''}`} data-reveal style={{ alignItems: 'center' }}>
                  <div className="exp-image-wrap" style={{ background: 'none', height: '580px', marginTop: 0 }}>
                    <div style={{ display: 'grid', gridTemplateRows: '1.2fr 0.8fr', gap: '16px', height: '100%' }}>
                      <div style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', backgroundColor: '#fff' }}>
                        {mainImg && <Image src={mainImg} alt={place.title} fill style={{ objectFit: 'cover' }} unoptimized />}
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        {thumbnails.slice(0, 2).map((thumb, idx) => (
                          <div key={idx} style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', backgroundColor: '#fff' }}>
                            {getImageUrl(thumb.image) && <Image src={getImageUrl(thumb.image)} alt="thumb" fill style={{ objectFit: 'cover' }} unoptimized />}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="exp-content">
                    <h3 className="exp-title" style={{ fontSize: '48px' }}>{place.title}</h3>
                    <p className="exp-desc">{place.description}</p>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.title)}`} target="_blank" rel="noopener noreferrer" className="view-location-btn" style={{ textDecoration: 'none' }}>View Location</a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Restaurants Section */}
        <div id="restaurants" className="category-content" style={{ marginBottom: '120px' }}>
          <div className="category-header" style={{ marginBottom: '40px' }}>
            <div className="category-title-wrap" style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
              <span style={{ display: 'inline-flex', transform: 'scale(1.3)', transformOrigin: 'left center' }}>
                {CATEGORY_ICONS['Restaurants & Bars']}
              </span>
              <h2 className="category-title" style={{ margin: 0 }}>Restaurants & Bars</h2>
            </div>
            <p className="category-desc" style={{ maxWidth: '100%' }}>
              Discover nearby restaurants and bars offering a mix of local flavours, international cuisine, and relaxed evening drinks.
            </p>
          </div>

          <div className="restaurants-split-container">
            {/* Left Column: Green Scrollable List */}
            <div className="restaurants-list-panel">
              {restaurants.map((restaurant) => (
                <div
                  key={restaurant.id}
                  id={`res-card-${restaurant.id}`}
                  className={`restaurant-item-card ${activeRestaurantId === restaurant.id ? 'active' : ''}`}
                  onClick={() => setActiveRestaurantId(restaurant.id)}
                >
                  <h4 className="res-card-title">{restaurant.title}</h4>
                  <div className="res-card-phone">
                    <span className="res-card-label">Phone :</span> {restaurant.phone}
                  </div>
                  <div className="res-card-address">
                    <span className="res-card-label">Adress :</span> {restaurant.address}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Interactive Map */}
            <div className="restaurants-map-panel">
              <RestaurantMap
                restaurants={restaurants}
                activeId={activeRestaurantId}
                onSelectRestaurant={(id) => {
                  setActiveRestaurantId(id);
                  const element = document.getElementById(`res-card-${id}`);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                  }
                }}
              />
            </div>
          </div>
        </div>

      </div> {/* End of explore-section */}

      <div style={{ background: '#DAE4D6', width: '100%', padding: '120px 0', marginTop: '120px' }}>
        <div style={{ maxWidth: '1432px', margin: '0 auto', padding: '0 64px' }}>
          <div className="experience-item" style={{ margin: 0, alignItems: 'center' }} data-reveal>
            <div className="exp-image-wrap" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '16px', background: 'none', height: '560px', marginTop: 0 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%' }}>
                <div style={{ position: 'relative', height: '260px', borderRadius: '16px', overflow: 'hidden' }}>
                  <Image src={getRestaurantImageSrc(0, "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80")} alt="Exp 1" fill style={{ objectFit: 'cover' }} unoptimized />
                </div>
                <div style={{ position: 'relative', flex: 1, borderRadius: '16px', overflow: 'hidden' }}>
                  <Image src={getRestaurantImageSrc(1, "https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80")} alt="Exp 2" fill style={{ objectFit: 'cover' }} unoptimized />
                </div>
              </div>
              <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', height: '100%' }}>
                <Image src={getRestaurantImageSrc(2, "https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?auto=format&fit=crop&q=80")} alt="Exp 3" fill style={{ objectFit: 'cover' }} unoptimized />
              </div>
            </div>
            <div className="exp-content">
              <h3 className="exp-title" style={{ fontSize: '64px', marginBottom: '32px' }}>{cmsData.res_heading || 'An Experience to Remember'}</h3>
              <p className="exp-desc" style={{ marginBottom: '48px' }}>
                {cmsData.res_description || 'Book now to experience a stay defined by comfort and quiet elegance.'}
              </p>
              <div style={{ display: 'flex', gap: '16px' }}>
                <a href="/book-your-stay#booking" style={{ background: '#5D765D', color: '#fff', padding: '12px 24px', borderRadius: '6px', border: '1px solid #5D765D', fontSize: '15px', fontWeight: '500', cursor: 'pointer', textDecoration: 'none', display: 'inline-block' }}>Book your stay</a>
                <a href="/#queries" style={{ background: 'transparent', color: '#5D765D', padding: '12px 24px', borderRadius: '6px', border: '1px solid #5D765D', fontSize: '15px', fontWeight: '500', cursor: 'pointer', textDecoration: 'none', display: 'inline-block' }}>Inquire</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SurroundingsContent;
