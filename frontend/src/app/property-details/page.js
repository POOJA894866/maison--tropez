'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import ScrollReveal from '../ScrollReveal';

const GUIDE_ICONS = {
  Address: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 22C16 18 20 14.4183 20 10C20 5.58172 16.4183 2 12 2C7.58172 2 4 5.58172 4 10C4 14.4183 8 18 12 22Z" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Find: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 20L3 17V4L9 7M9 20L15 17M9 20V7M15 17L21 20V7L15 4M15 17V4M9 7L15 4" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Nice: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g clipPath="url(#clip0_530_7080)">
        <path d="M12.6796 9C12.6796 9 15.6097 9 18.8907 9C21.1599 9 23 10.9275 23 13.3052C23 15.6829 21.1604 17.6104 18.8912 17.6104H12.0034C9.79241 17.6104 8 19.4885 8 21.8052C8 24.1219 9.79241 26 12.0034 26H18.4204" stroke="#5D765D" strokeWidth="2" strokeLinecap="round"/>
        <path d="M1 5.88325C1 3.75315 2.69058 2 4.77604 2C6.8615 2 8.55208 3.75315 8.55208 5.88325C8.55208 6.57039 8.37392 7.25245 8.03567 7.8464L6.60851 10.3527C5.79334 11.7842 5.38574 12.5 4.77604 12.5C4.16635 12.5 3.75875 11.7842 2.94357 10.3527L1.51641 7.8464C1.17817 7.25245 1 6.57039 1 5.88325ZM22.4479 23.3832C22.4479 21.2531 24.1385 19.5 26.224 19.5C28.3095 19.5 30 21.2531 30 23.3832C30 24.0704 29.8218 24.7524 29.4834 25.3464L28.0564 27.8526C27.2414 29.2841 26.8336 30 26.224 30C25.6143 30 25.2067 29.2841 24.3915 27.8526L22.9643 25.3464C22.6261 24.7524 22.4479 24.0704 22.4479 23.3832Z" stroke="#5D765D" strokeWidth="2"/>
        <path d="M6.0641 6.07258C6.0641 6.66495 5.60204 7.14516 5.03205 7.14516C4.46206 7.14516 4 6.66495 4 6.07258C4 5.48021 4.46206 5 5.03205 5C5.60204 5 6.0641 5.48021 6.0641 6.07258ZM27 22.9274C27 23.5198 26.5379 24 25.9679 24C25.398 24 24.9359 23.5198 24.9359 22.9274C24.9359 22.335 25.398 21.8548 25.9679 21.8548C26.5379 21.8548 27 22.335 27 22.9274Z" fill="#5D765D"/>
      </g>
      <defs>
        <clipPath id="clip0_530_7080">
          <rect width="32" height="32" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  ),
  Toulon: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g clipPath="url(#clip0_530_7089)">
        <path d="M12.6796 9C12.6796 9 15.6097 9 18.8907 9C21.1599 9 23 10.9275 23 13.3052C23 15.6829 21.1604 17.6104 18.8912 17.6104H12.0034C9.79241 17.6104 8 19.4885 8 21.8052C8 24.1219 9.79241 26 12.0034 26H18.4204" stroke="#5D765D" strokeWidth="2" strokeLinecap="round"/>
        <path d="M1 5.88325C1 3.75315 2.69058 2 4.77604 2C6.8615 2 8.55208 3.75315 8.55208 5.88325C8.55208 6.57039 8.37392 7.25245 8.03567 7.8464L6.60851 10.3527C5.79334 11.7842 5.38574 12.5 4.77604 12.5C4.16635 12.5 3.75875 11.7842 2.94357 10.3527L1.51641 7.8464C1.17817 7.25245 1 6.57039 1 5.88325ZM22.4479 23.3832C22.4479 21.2531 24.1385 19.5 26.224 19.5C28.3095 19.5 30 21.2531 30 23.3832C30 24.0704 29.8218 24.7524 29.4834 25.3464L28.0564 27.8526C27.2414 29.2841 26.8336 30 26.224 30C25.6143 30 25.2067 29.2841 24.3915 27.8526L22.9643 25.3464C22.6261 24.7524 22.4479 24.0704 22.4479 23.3832Z" stroke="#5D765D" strokeWidth="2"/>
        <path d="M6.0641 6.07258C6.0641 6.66495 5.60204 7.14516 5.03205 7.14516C4.46206 7.14516 4 6.66495 4 6.07258C4 5.48021 4.46206 5 5.03205 5C5.60204 5 6.0641 5.48021 6.0641 6.07258ZM27 22.9274C27 23.5198 26.5379 24 25.9679 24C25.398 24 24.9359 23.5198 24.9359 22.9274C24.9359 22.335 25.398 21.8548 25.9679 21.8548C26.5379 21.8548 27 22.335 27 22.9274Z" fill="#5D765D"/>
      </g>
      <defs>
        <clipPath id="clip0_530_7089">
          <rect width="32" height="32" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  ),
  Approach: (
    <svg width="28" height="27" viewBox="0 0 28 27" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 25.1647V8.96129C0 8.36837 0.163917 7.82849 0.49175 7.34166C0.82075 6.85601 1.25475 6.5065 1.79375 6.29314L17.7292 0.113446C18.2006 -0.0763354 18.6392 -0.0280062 19.0452 0.258435C19.4513 0.546054 19.6542 0.940942 19.6542 1.4431V14.6229H22.6152C22.6152 13.8744 22.8789 13.2343 23.4062 12.7027C23.9324 12.1687 24.5653 11.9017 25.305 11.9017C26.0447 11.9017 26.6788 12.1681 27.2073 12.7009C27.7358 13.2337 28 13.8744 28 14.6229V25.1647C28 25.6833 27.8256 26.1189 27.4767 26.4713C27.1279 26.8238 26.6963 27 26.1818 27H1.82C1.3055 27 0.873834 26.8238 0.525 26.4713C0.176167 26.1189 0.00116667 25.6845 0 25.1647ZM1.75 25.2318H10.5V17.4803C10.5 16.694 10.7771 16.0215 11.3313 15.4628C11.8854 14.9041 12.5504 14.6241 13.3263 14.6229H17.9042V1.89928L2.42375 7.9393C2.22075 8.03006 2.05742 8.16621 1.93375 8.34774C1.81125 8.53045 1.75 8.73497 1.75 8.96129V25.2318ZM12.25 25.2318H17.9025V22.5124C17.9025 22.147 18.0367 21.8287 18.305 21.5576C18.5733 21.2865 18.8883 21.1509 19.25 21.1509C19.6117 21.1509 19.9267 21.2865 20.195 21.5576C20.4633 21.8287 20.5975 22.147 20.5975 22.5124V25.2318H26.25V16.3911H13.328C13.013 16.3911 12.7546 16.493 12.5528 16.697C12.3509 16.9009 12.25 17.162 12.25 17.4803V25.2318Z" fill="#5D765D"/>
    </svg>
  ),
  Parking: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M23.35 1C22.9787 1 22.6226 1.14846 22.36 1.41271C22.0975 1.67697 21.95 2.03538 21.95 2.40909V9.45455C21.95 9.82826 22.0975 10.1867 22.36 10.4509C22.6226 10.7152 22.9787 10.8636 23.35 10.8636H25.1V31.1193C25.1 31.3529 25.1922 31.5769 25.3563 31.7421C25.5204 31.9072 25.7429 32 25.975 32C26.2071 32 26.4296 31.9072 26.5937 31.7421C26.7578 31.5769 26.85 31.3529 26.85 31.1193V10.8636H28.6C28.9713 10.8636 29.3274 10.7152 29.59 10.4509C29.8525 10.1867 30 9.82826 30 9.45455V2.40909C30 2.03538 29.8525 1.67697 29.59 1.41271C29.3274 1.14846 28.9713 1 28.6 1H23.35ZM20.55 3.94993C20.2017 3.86257 19.8442 3.81833 19.4853 3.81818H9.4711C8.49191 3.81827 7.54105 4.14897 6.77071 4.75737C6.00036 5.36577 5.45507 6.21668 5.2221 7.17393L4.667 9.45455H2.875C2.64294 9.45455 2.42038 9.54733 2.25628 9.71249C2.09219 9.87765 2 10.1017 2 10.3352C2 10.5688 2.09219 10.7928 2.25628 10.958C2.42038 11.1231 2.64294 11.2159 2.875 11.2159H4.2386L3.9355 12.4608C3.3671 12.6742 2.87709 13.0573 2.53115 13.5589C2.1852 14.0604 1.99987 14.6565 2 15.267V27.5966C2 28.2039 2.23969 28.7863 2.66633 29.2157C3.09298 29.6451 3.67163 29.8864 4.275 29.8864H6.725C7.32837 29.8864 7.90702 29.6451 8.33367 29.2157C8.76031 28.7863 9 28.2039 9 27.5966V25.3068H20.2V27.5966C20.2 28.2039 20.4397 28.7863 20.8663 29.2157C21.293 29.6451 21.8716 29.8864 22.475 29.8864H23.7V28.125H22.475C22.3358 28.125 22.2022 28.0693 22.1038 27.9702C22.0053 27.8711 21.95 27.7367 21.95 27.5966V25.3068H23.7V23.5455H3.75V15.267C3.75 14.5865 4.2988 14.0341 4.975 14.0341H23.7V12.2727H5.7828L6.9217 7.59314C7.06145 7.01876 7.38862 6.50818 7.85083 6.14311C8.31304 5.77805 8.88357 5.5796 9.4711 5.57955H19.486C19.8612 5.57955 20.2231 5.65986 20.5507 5.80641L20.55 3.94993ZM11.975 19.3182C11.7429 19.3182 11.5204 19.411 11.3563 19.5761C11.1922 19.7413 11.1 19.9653 11.1 20.1989C11.1 20.4324 11.1922 20.6564 11.3563 20.8216C11.5204 20.9868 11.7429 21.0795 11.975 21.0795H17.225C17.4571 21.0795 17.6796 20.9868 17.8437 20.8216C18.0078 20.6564 18.1 20.4324 18.1 20.1989C18.1 19.9653 18.0078 19.7413 17.8437 19.5761C17.6796 19.411 17.4571 19.3182 17.225 19.3182H11.975ZM7.6 19.3182C7.9713 19.3182 8.3274 19.1697 8.58995 18.9055C8.8525 18.6412 9 18.2828 9 17.9091C9 17.5354 8.8525 17.177 8.58995 16.9127C8.3274 16.6485 7.9713 16.5 7.6 16.5C7.2287 16.5 6.8726 16.6485 6.61005 16.9127C6.3475 17.177 6.2 17.5354 6.2 17.9091C6.2 18.2828 6.3475 18.6412 6.61005 18.9055C6.8726 19.1697 7.2287 19.3182 7.6 19.3182ZM23 17.9091C23 18.2828 22.8525 18.6412 22.59 18.9055C22.3274 19.1697 21.9713 19.3182 21.6 19.3182C21.2287 19.3182 20.8726 19.1697 20.61 18.9055C20.3475 18.6412 20.2 18.2828 20.2 17.9091C20.2 17.5354 20.3475 17.177 20.61 16.9127C20.8726 16.6485 21.2287 16.5 21.6 16.5C21.9713 16.5 22.3274 16.6485 22.59 16.9127C22.8525 17.177 23 17.5354 23 17.9091ZM3.75 27.5966V25.3068H7.25V27.5966C7.25 27.7367 7.19469 27.8711 7.09623 27.9702C6.99777 28.0693 6.86424 28.125 6.725 28.125H4.275C4.13576 28.125 4.00223 28.0693 3.90377 27.9702C3.80531 27.8711 3.75 27.7367 3.75 27.5966Z" fill="#5D765D"/>
    </svg>
  )
};

const getHouseSectionIcon = (title) => {
  const t = title.toLowerCase();
  if (t.includes('switch') || t.includes('light')) {
    return (
      <svg width="20" height="30" viewBox="0 0 20 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 23V21.5C13 19.6875 14.9713 17.9732 16.25 16.75C18.0525 15.0269 19 12.7119 19 10C19 5.00004 15.0169 1.00003 10 1.00003C8.81721 0.996736 7.6454 1.22728 6.55198 1.6784C5.45856 2.12952 4.4651 2.79233 3.62872 3.62872C2.79233 4.4651 2.12952 5.45856 1.6784 6.55198C1.22728 7.6454 0.996736 8.81721 1.00003 10C1.00003 12.615 1.98816 15.0869 3.75003 16.75C5.02191 17.9507 7.00003 19.6688 7.00003 21.5V23M8.00003 29H12M7.00003 26H13M10 23V15" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  }
  if (t.includes('shutter') || t.includes('window')) {
    return (
      <svg width="25" height="29" viewBox="0 0 25 29" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.8139 26.3501H22.3853V14.9751H1.8139V26.3501ZM2.8699 28.1001C2.1019 28.1001 1.44818 27.8248 0.908752 27.2741C0.369324 26.7234 0.0996094 26.0567 0.0996094 25.2738V2.92635C0.0996094 2.14468 0.369324 1.47793 0.908752 0.926098C1.44818 0.375431 2.1019 0.100098 2.8699 0.100098H21.331C22.0968 0.100098 22.7499 0.375431 23.2905 0.926098C23.8299 1.47676 24.0996 2.1441 24.0996 2.9281V25.2738C24.0996 26.0555 23.8299 26.7223 23.2905 27.2741C22.751 27.8248 22.0979 28.1001 21.331 28.1001H2.8699ZM1.8139 13.2251H10.7796V12.5863C10.7796 12.3973 10.8493 12.2323 10.9888 12.0911C11.127 11.9499 11.2888 11.8793 11.4739 11.8793H12.7253C12.9105 11.8793 13.0722 11.9499 13.2105 12.0911C13.3488 12.2323 13.4179 12.3968 13.4179 12.5846V13.2251H22.3853V2.9281C22.3853 2.6131 22.2865 2.35468 22.0888 2.15285C21.891 1.95101 21.6385 1.8501 21.331 1.8501H2.86818C2.56075 1.8501 2.30818 1.95101 2.11047 2.15285C1.91275 2.35468 1.8139 2.6131 1.8139 2.9281V13.2251ZM2.8699 26.3501H22.3853H1.8139H2.8699Z" fill="#5D765D"/>
        <path d="M22.3853 26.3501H2.8699H1.8139V14.9751H22.3853V26.3501H1.8139M2.8699 28.1001C2.1019 28.1001 1.44818 27.8248 0.908752 27.2741C0.369324 26.7234 0.0996094 26.0567 0.0996094 25.2738V2.92635C0.0996094 2.14468 0.369324 1.47793 0.908752 0.926098C1.44818 0.375431 2.1019 0.100098 2.8699 0.100098H21.331C22.0968 0.100098 22.7499 0.375431 23.2905 0.926098C23.8299 1.47676 24.0996 2.1441 24.0996 2.9281V25.2738C24.0996 26.0555 23.8299 26.7223 23.2905 27.2741C22.751 27.8248 22.0979 28.1001 21.331 28.1001H2.8699ZM1.8139 13.2251H10.7796V12.5863C10.7796 12.3973 10.8493 12.2323 10.9888 12.0911C11.127 11.9499 11.2888 11.8793 11.4739 11.8793H12.7253C12.9105 11.8793 13.0722 11.9499 13.2105 12.0911C13.3488 12.2323 13.4179 12.3968 13.4179 12.5846V13.2251H22.3853V2.9281C22.3853 2.6131 22.2865 2.35468 22.0888 2.15285C21.891 1.95101 21.6385 1.8501 21.331 1.8501H2.86818C2.56075 1.8501 2.30818 1.95101 2.11047 2.15285C1.91275 2.35468 1.8139 2.6131 1.8139 2.9281V13.2251Z" stroke="#5D765D" strokeWidth="0.2"/>
      </svg>
    );
  }
  if (t.includes('living') || t.includes('terrace') || t.includes('pool') || t.includes('living area') || t.includes('main living')) {
    return (
      <svg width="27" height="30" viewBox="0 0 27 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 17.8L2.38889 24.8M2.38889 24.8L1 29M2.38889 24.8H6.07361C7.05139 24.8 7.28194 24.996 7.44306 25.9704L7.94444 29M26 17.8L24.6111 24.8M24.6111 24.8L26 29M24.6111 24.8H20.9264C19.9486 24.8 19.7181 24.996 19.5569 25.9704L19.0556 29M13.5 12.2V29M12.1111 29H14.8889M9.33333 19.2H17.6667M3.22222 8.5698C6.09722 7.2132 8.99028 5.06 11.125 2.9096C12.3875 1.6356 13.0194 1 13.5 1C13.9806 1 14.6111 1.637 15.8764 2.9096C18.0097 5.0586 20.9028 7.2132 23.7764 8.5698C24.7542 9.0318 25.3514 9.6002 25.8236 10.709C26.1847 11.556 26.0222 12.2 25.0375 12.2H1.9625C0.976389 12.2 0.815278 11.556 1.17639 10.709C1.64861 9.6002 2.24583 9.0318 3.22222 8.5698Z" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  }
  if (t.includes('conditioning') || t.includes('air') || t.includes('ac')) {
    return (
      <svg width="29" height="26" viewBox="0 0 29 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.66667 13H21M19.6667 1C22.7853 1 24.344 1 25.4827 1.71467C26.0766 2.08779 26.5789 2.59002 26.952 3.184C27.6667 4.32267 27.6667 5.88 27.6667 9C27.6667 12.12 27.6667 13.6773 26.9507 14.816C26.5781 15.4092 26.0769 15.9109 25.484 16.284C24.3427 17 22.784 17 19.6667 17H9C5.88133 17 4.32267 17 3.184 16.284C2.59031 15.9116 2.08811 15.4103 1.71467 14.8173C1 13.676 1 12.1173 1 9C1 5.88267 1 4.32267 1.71467 3.184C2.08779 2.59002 2.59002 2.08779 3.184 1.71467C4.32267 1 5.88 1 9 1H19.6667Z" stroke="#5D765D" strokeWidth="2" strokeLinecap="round"/>
        <path d="M6.33398 25C7.04123 25 7.71951 24.719 8.2196 24.219C8.7197 23.7189 9.00065 23.0406 9.00065 22.3333V21M22.334 25C21.6267 25 20.9485 24.719 20.4484 24.219C19.9483 23.7189 19.6673 23.0406 19.6673 22.3333V21M14.334 21V25M22.5007 6.33333H22.334M22.6673 6.33333C22.6673 6.42174 22.6322 6.50652 22.5697 6.56904C22.5072 6.63155 22.4224 6.66667 22.334 6.66667C22.2456 6.66667 22.1608 6.63155 22.0983 6.56904C22.0358 6.50652 22.0007 6.42174 22.0007 6.33333C22.0007 6.24493 22.0358 6.16014 22.0983 6.09763C22.1608 6.03512 22.2456 6 22.334 6C22.4224 6 22.5072 6.03512 22.5697 6.09763C22.6322 6.16014 22.6673 6.24493 22.6673 6.33333Z" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  }
  if (t.includes('outdoor') || t.includes('garden') || t.includes('tree') || t.includes('yard')) {
    return (
      <svg width="26" height="29" viewBox="0 0 26 29" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 15.6671V10.3337C1 9.27287 1.42143 8.25546 2.17157 7.50531C2.92172 6.75517 3.93913 6.33374 5 6.33374H7.66667C8.72753 6.33374 9.74495 6.75517 10.4951 7.50531C11.2452 8.25546 11.6667 9.27287 11.6667 10.3337V15.6671C11.6667 16.7279 11.2452 17.7454 10.4951 18.4955C9.74495 19.2456 8.72753 19.6671 7.66667 19.6671H5C3.93913 19.6671 2.92172 19.2456 2.17157 18.4955C1.42143 17.7454 1 16.7279 1 15.6671Z" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10.334 3.00042L11.8807 1.45376C12.0294 1.30478 12.2071 1.18774 12.4027 1.10982C12.5982 1.0319 12.8077 0.994734 13.0182 1.0006C13.2286 1.00647 13.4357 1.05524 13.6266 1.14394C13.8176 1.23264 13.9884 1.35939 14.1287 1.51642L19.3913 7.39109C19.5232 7.52293 19.613 7.69091 19.6494 7.8738C19.6858 8.05668 19.6671 8.24625 19.5958 8.41853C19.5244 8.5908 19.4035 8.73804 19.2485 8.84162C19.0934 8.9452 18.9111 9.00046 18.7246 9.00042H17.0007L22.058 14.0578C22.1899 14.1896 22.2797 14.3576 22.3161 14.5405C22.3525 14.7233 22.3338 14.9129 22.2624 15.0852C22.1911 15.2575 22.0702 15.4047 21.9151 15.5083C21.7601 15.6119 21.5778 15.6671 21.3913 15.6671H19.6673L24.7246 20.7244C24.8565 20.8563 24.9463 21.0242 24.9827 21.2071C25.0191 21.39 25.0004 21.5796 24.9291 21.7519C24.8577 21.9241 24.7369 22.0714 24.5818 22.175C24.4267 22.2785 24.2445 22.3338 24.058 22.3338H13.0007M14.334 22.3338V27.6671M6.33398 13.0004V27.6671" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  }
  // Default fallback icon
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5D765D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
};

const staticSettleInItems = [
  {
    title: "Light switches",
    description: "Light switches are located just inside the main entrance and throughout the living space"
  },
  {
    title: "Shutters",
    description: "Shutters can be opened to bring in natural light and views across the grounds"
  },
  {
    title: "Living Area",
    description: "The main living area opens directly onto the terrace and pool"
  },
  {
    title: "Air Conditioning",
    description: "Air conditioning controls are located in each main room"
  },
  {
    title: "Outdoor areas",
    description: "Outdoor areas are ready to use, simply step out and enjoy"
  }
];

const getBullets = (desc) => {
  if (!desc) return [];
  return desc
    .split(/\r?\n|•/)
    .map(bullet => bullet.trim())
    .filter(bullet => bullet.length > 0);
};

export default function PropertyDetailsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
        const res = await fetch(`${apiUrl}/api/v2/pages/?type=home.PropertyDetailsPage&fields=*`, { cache: 'no-store' });
        const json = await res.json();
        console.log("Property Details Data:", json);
        if (json.items && json.items[0]) {
          setData(json.items[0]);
        }
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    fetchData();
  }, []);

  if (!data) return <div style={{ padding: '100px', textAlign: 'center' }}>Loading...</div>;

  const getImageUrl = (img) => {
    if (!img) return null;
    let url = img.url || img.meta?.download_url;
    if (!url) return null;
    if (url.startsWith('http')) return url;
    
    const baseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
    const path = url.startsWith('/') ? url : `/${url}`;
    const finalUrl = `${baseUrl}${path}`;
    console.log("Constructed Image URL:", finalUrl);
    return finalUrl;
  };

  return (
    <main className="property-details-page" style={{ backgroundColor: '#fff', color: '#1a1a1a', overflowX: 'hidden' }}>
      <ScrollReveal />
      
      {/* Hero Section */}
      <section className="guide-hero" style={{ padding: '120px 64px 80px', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '80px', alignItems: 'center' }}>
          <div style={{ flex: '1' }}>
            <h1 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '64px', fontWeight: '300', marginBottom: '32px', lineHeight: '1.1' }}>
              {data.hero_heading}
            </h1>
            <p style={{ fontSize: '18px', color: '#4A4A4A', maxWidth: '520px', lineHeight: '1.7', fontWeight: '500', marginBottom: '32px' }}>
              Welcome to your private stay.
            </p>
            <p style={{ fontSize: '16px', color: '#666', maxWidth: '520px', lineHeight: '1.7' }}>
              {data.hero_description || "This space has been created to ensure everything feels seamless from the moment you arrive. Take a few moments to familiarise yourself before your journey, so that when you reach the villa, you can fully switch off and settle in with ease."}
            </p>
            <p style={{ fontSize: '16px', color: '#666', marginTop: '24px' }}>If there is anything you need at any point, we are here.</p>
          </div>
          <div style={{ flex: '1.2', position: 'relative', height: '480px', borderRadius: '32px', overflow: 'hidden' }}>
             {/* Main Welcome Image */}
             <div style={{ position: 'absolute', inset: 0, backgroundColor: '#f5f5f5' }}>
                {data.hero_image ? (
                  <img src={getImageUrl(data.hero_image)} alt="Welcome" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <>
                    <Image src="/images/logog.png" alt="Welcome" fill style={{ objectFit: 'cover', opacity: 0.15 }} />
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                       <h2 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '80px', color: '#5D765D', opacity: 0.3 }}>Welcome</h2>
                    </div>
                  </>
                )}
             </div>
          </div>
        </div>
      </section>

      {/* Arrival Section */}
      <section id="arrival" style={{ backgroundColor: '#F4F6F2', padding: '120px 64px', position: 'relative' }}>
        {/* Decorative Triangle */}
        <div style={{ position: 'absolute', top: 0, right: 0, width: '120px', height: '120px', background: '#5D765D', clipPath: 'polygon(100% 0, 0 0, 100% 100%)', opacity: 0.8 }}></div>
        
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '56px', marginBottom: '80px', fontWeight: '300' }}>{data.arrival_heading}</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', marginBottom: '80px' }}>
            {/* Address */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                {GUIDE_ICONS.Address}
                <h3 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '24px', fontWeight: '400' }}>Address</h3>
              </div>
              <p style={{ color: '#4A4A4A', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '1px', lineHeight: '1.7' }}>{data.arrival_address}</p>
            </div>
            
            {/* Find us easily */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                {GUIDE_ICONS.Find}
                <h3 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '24px', fontWeight: '400' }}>Find us easily</h3>
              </div>
              <div style={{ width: '100%', height: '240px', background: '#DAE4D6', borderRadius: '16px', position: 'relative', overflow: 'hidden' }}>
                 {data.arrival_map ? (
                   <img src={getImageUrl(data.arrival_map)} alt="Map" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                 ) : (
                   <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ width: '40px', height: '40px', background: '#1a1a1a', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <div style={{ width: '8px', height: '8px', background: '#fff', borderRadius: '50%' }}></div>
                      </div>
                   </div>
                 )}
              </div>
            </div>
          </div>

          {/* Directions Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px 80px' }}>
             <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                   {GUIDE_ICONS.Nice}
                   <h4 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '24px', fontWeight: '400' }}>From Nice Airport</h4>
                </div>
                <p style={{ fontSize: '16px', color: '#4A4A4A', lineHeight: '1.7' }}>{data.arrival_from_nice || "Allow approximately 1 hour 30 minutes. Follow the A8 motorway towards Saint-Tropez, exiting towards Le Muy, then continue through Sainte-Maxime before crossing into the Gulf of Saint-Tropez."}</p>
             </div>
             <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                   {GUIDE_ICONS.Toulon}
                   <h4 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '24px', fontWeight: '400' }}>From Toulon Airport</h4>
                </div>
                <p style={{ fontSize: '16px', color: '#4A4A4A', lineHeight: '1.7' }}>{data.arrival_from_toulon || "Allow approximately 1 hour 15 minutes. Follow signs towards Hyères, then La Londe-les-Maures and continue along the coastal route towards Cogolin and Saint-Tropez."}</p>
             </div>
             <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                   {GUIDE_ICONS.Approach}
                   <h4 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '24px', fontWeight: '400' }}>Final approach</h4>
                </div>
                <p style={{ fontSize: '16px', color: '#4A4A4A', lineHeight: '1.7' }}>{data.arrival_final_approach || "As you come into the local area, you will pass vineyards and quiet countryside roads. The entrance to the villa is set just off the road, offering privacy and space. The gate will be clearly visible as you approach."}</p>
             </div>
             <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                   {GUIDE_ICONS.Parking}
                   <h4 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '24px', fontWeight: '400' }}>Parking</h4>
                </div>
                <p style={{ fontSize: '16px', color: '#4A4A4A', lineHeight: '1.7' }}>{data.arrival_parking || "Private parking is available within the grounds. You can drive straight in and park close to the house."}</p>
             </div>
          </div>
        </div>
      </section>

      {/* Access Section */}
      <section id="access" style={{ padding: '112px 112px', position: 'relative' }}>
        {/* Decorative Triangle */}
        <div style={{ position: 'absolute', bottom: 0, right: 0, width: '160px', height: '160px', background: '#DEE3DE', clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}></div>

        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '56px', marginBottom: '24px', fontWeight: '300' }}>{data.access_heading}</h2>
          <p style={{ fontSize: '18px', color: '#4A4A4A', marginBottom: '64px', maxWidth: '600px' }}>{data.access_subheading}</p>
          
          <div style={{ display: 'flex', gap: '32px', maxWidth: '800px' }}>
             <div style={{ flex: '1', background: '#D9E0D9', padding: '40px', borderRadius: '16px', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '24px', fontWeight: '400', marginBottom: '32px', textAlign: 'center', color: '#1A1A1A' }}>Gate access code</h3>
                <div style={{ background: '#ffffff', padding: '24px', borderRadius: '12px', textAlign: 'center', fontSize: '18px', fontWeight: '600', letterSpacing: '2px', minHeight: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1A1A1A' }}>
                   {data.access_gate_code}
                </div>
             </div>
             <div style={{ flex: '1', background: '#D9E0D9', padding: '40px', borderRadius: '16px', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '24px', fontWeight: '400', marginBottom: '32px', textAlign: 'center', color: '#1A1A1A' }}>House entry</h3>
                <div style={{ background: '#ffffff', padding: '24px', borderRadius: '12px', textAlign: 'center', fontSize: '15px', fontWeight: '600', lineHeight: '1.6', minHeight: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1A1A1A' }}>
                   {data.access_house_entry}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Dynamic Sections (Steps & House) */}
      {data.settling_steps && data.settling_steps.length > 0 && (
        <section style={{ backgroundColor: '#5D765D', color: '#fff', padding: '112px 112px' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '56px', marginBottom: '80px', fontWeight: '300' }}>Step by Step</h2>
            <div style={{ display: 'flex', alignItems: 'stretch', gap: '16px', flexWrap: 'wrap', justifyContent: 'space-between' }}>
              {data.settling_steps.map((step, i) => (
                <div key={i} style={{ display: 'flex', flex: '1', gap: '16px', alignItems: 'center' }}>
                  {/* Card */}
                  <div style={{
                    flex: '1',
                    minWidth: '200px',
                    maxWidth: '240px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '24px',
                    padding: '32px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '24px',
                    minHeight: '230px'
                  }}>
                    <span style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '56px', fontWeight: '400', color: '#ffffff', opacity: 0.9, lineHeight: 1 }}>
                      0{i+1}
                    </span>
                    <p style={{ fontSize: '15px', lineHeight: '1.6', opacity: 0.9, color: '#ffffff', fontWeight: '300' }}>
                      {step.description}
                    </p>
                  </div>
                  
                  {/* Arrow (except after last step) */}
                  {i < data.settling_steps.length - 1 && (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.7 }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Settle In Section */}
      <section style={{ padding: '112px 112px', backgroundColor: '#fff', position: 'relative' }}>
        {/* Decorative Triangle */}
        <div style={{ position: 'absolute', bottom: 0, right: 0, width: '160px', height: '160px', background: '#DEE3DE', clipPath: 'polygon(100% 0, 100% 100%, 0 100%)', opacity: 0.5 }}></div>

        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '56px', marginBottom: '16px', fontWeight: '300', color: '#1A1A1A' }}>Settle In</h2>
          <p style={{ fontSize: '18px', color: '#4A4A4A', marginBottom: '80px', maxWidth: '600px' }}>Those first few minutes matter.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '48px 80px', maxWidth: '1200px' }}>
            {staticSettleInItems.map((section, i) => (
              <div key={i} style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{ flexShrink: 0, marginTop: '2px' }}>
                  {getHouseSectionIcon(section.title)}
                </div>
                <div>
                  <p style={{ fontSize: '15px', color: '#4A4A4A', lineHeight: '1.6', margin: 0 }}>
                    {section.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '24px', fontStyle: 'italic', color: '#1A1A1A', marginTop: '80px' }}>
            This is your time to slow down.
          </p>
        </div>
      </section>

      {/* Wi-Fi Section */}
      <section id="wifi" style={{ backgroundColor: '#fff', padding: '112px 112px', position: 'relative' }}>
        {/* Decorative Triangle */}
        <div style={{ position: 'absolute', bottom: 0, right: 0, width: '160px', height: '160px', background: '#F4F6F2', clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}></div>
        
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '56px', marginBottom: '24px', fontWeight: '300' }}>{data.wifi_heading}</h2>
          <p style={{ fontSize: '18px', color: '#4A4A4A', marginBottom: '64px', maxWidth: '600px' }}>Stay connected if you need to, switch off if you prefer.</p>
          
          <div style={{ display: 'flex', gap: '32px', maxWidth: '800px' }}>
             <div style={{ flex: '1', background: '#F4F6F2', padding: '40px', borderRadius: '16px', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '24px', fontWeight: '400', marginBottom: '32px', textAlign: 'center', color: '#1A1A1A' }}>Network</h3>
                <div style={{ background: '#ffffff', padding: '24px', borderRadius: '12px', textAlign: 'center', fontSize: '18px', fontWeight: '600', letterSpacing: '1px', minHeight: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1A1A1A' }}>
                   {data.wifi_network}
                </div>
             </div>
             <div style={{ flex: '1', background: '#F4F6F2', padding: '40px', borderRadius: '16px', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '24px', fontWeight: '400', marginBottom: '32px', textAlign: 'center', color: '#1A1A1A' }}>Password</h3>
                <div style={{ background: '#ffffff', padding: '24px', borderRadius: '12px', textAlign: 'center', fontSize: '18px', fontWeight: '600', letterSpacing: '1px', minHeight: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1A1A1A' }}>
                   {data.wifi_password}
                </div>
             </div>
          </div>
          <p style={{ fontSize: '14px', color: '#999', marginTop: '40px', fontStyle: 'italic' }}>Please check with point for the starlink details.</p>
        </div>
      </section>

      {/* The House Section */}
      {data.house_sections && data.house_sections.length > 0 && (
        <section id="house" style={{ backgroundColor: '#F4F6F2', padding: '120px 112px', position: 'relative' }}>
          {/* Decorative Triangle */}
          <div style={{ position: 'absolute', top: 0, right: 0, width: '120px', height: '120px', background: '#5D765D', clipPath: 'polygon(100% 0, 0 0, 100% 100%)', opacity: 0.1 }}></div>
          
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '56px', marginBottom: '24px', fontWeight: '300', color: '#1A1A1A' }}>The House</h2>
            <p style={{ fontSize: '18px', color: '#4A4A4A', marginBottom: '80px', maxWidth: '600px' }}>Everything is designed to feel intuitive, but here are a few helpful notes.</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px 64px' }}>
              {data.house_sections.map((section, i) => {
                const bullets = getBullets(section.description);
                return (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column' }}>
                    {/* Card Image with centered Title Overlay */}
                    <div style={{ 
                      width: '100%', 
                      height: '300px', 
                      position: 'relative', 
                      borderRadius: '24px', 
                      overflow: 'hidden',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                    }}>
                      {section.image ? (
                        <img 
                          src={getImageUrl(section.image)} 
                          alt={section.title} 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                        />
                      ) : (
                        <div style={{ width: '100%', height: '100%', backgroundColor: '#DAE4D6' }}></div>
                      )}
                      {/* Dark overlay and Text */}
                      <div style={{ 
                        position: 'absolute', 
                        inset: 0, 
                        background: 'rgba(0, 0, 0, 0.35)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center' 
                      }}>
                        <h3 style={{ 
                          fontFamily: "'Abyssinica SIL', serif", 
                          fontSize: '32px', 
                          color: '#ffffff', 
                          fontWeight: '300',
                          letterSpacing: '1px'
                        }}>
                          {section.title}
                        </h3>
                      </div>
                    </div>

                    {/* Bullet Points */}
                    {bullets.length > 0 && (
                      <ul style={{ 
                        paddingLeft: '20px', 
                        margin: '20px 0 0 0', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        gap: '10px',
                        listStyleType: 'disc'
                      }}>
                        {bullets.map((bullet, idx) => (
                          <li key={idx} style={{ 
                            fontSize: '15px', 
                            color: '#4A4A4A', 
                            lineHeight: '1.6' 
                          }}>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
      {/* Outdoor Living Section */}
      {data.outdoor_heading && (
        <section id="outdoor" style={{ backgroundColor: '#4A5E4A', padding: '120px 112px', position: 'relative', overflow: 'hidden' }}>
          {/* Decorative dark green triangle */}
          <div style={{ position: 'absolute', bottom: 0, right: 0, width: '160px', height: '160px', background: '#3D4F3D', clipPath: 'polygon(100% 0, 100% 100%, 0 100%)', opacity: 0.5 }}></div>
          
          <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '80px', alignItems: 'center' }}>
            {/* Left Image Pair */}
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center', flexShrink: 0 }}>
              {data.outdoor_image_1 ? (
                <img 
                  src={getImageUrl(data.outdoor_image_1)} 
                  alt="Outdoor 1" 
                  style={{ width: '400px', height: '400px', borderRadius: '24px', objectFit: 'cover', boxShadow: '0 8px 30px rgba(0,0,0,0.15)' }} 
                />
              ) : (
                <div style={{ width: '400px', height: '400px', borderRadius: '24px', backgroundColor: '#3D4F3D' }}></div>
              )}
              {data.outdoor_image_2 ? (
                <img 
                  src={getImageUrl(data.outdoor_image_2)} 
                  alt="Outdoor 2" 
                  style={{ width: '200px', height: '400px', borderRadius: '24px', objectFit: 'cover', boxShadow: '0 8px 30px rgba(0,0,0,0.15)' }} 
                />
              ) : (
                <div style={{ width: '200px', height: '400px', borderRadius: '24px', backgroundColor: '#3D4F3D' }}></div>
              )}
            </div>

            {/* Right Text Content */}
            <div style={{ color: '#ffffff' }}>
              <h2 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '56px', marginBottom: '24px', fontWeight: '300', color: '#ffffff' }}>
                {data.outdoor_heading}
              </h2>
              <p style={{ fontSize: '18px', color: 'rgba(255, 255, 255, 0.9)', marginBottom: '40px', maxWidth: '600px', lineHeight: '1.5' }}>
                {data.outdoor_subheading}
              </p>
              
              {data.outdoor_bullets && (
                <ul style={{ 
                  paddingLeft: '20px', 
                  margin: '0 0 40px 0', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '12px',
                  listStyleType: 'disc'
                }}>
                  {getBullets(data.outdoor_bullets).map((bullet, idx) => (
                    <li key={idx} style={{ 
                      fontSize: '15px', 
                      color: 'rgba(255, 255, 255, 0.9)', 
                      lineHeight: '1.6' 
                    }}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {data.outdoor_note && (
                <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.7)', fontStyle: 'italic', margin: 0 }}>
                  {data.outdoor_note}
                </p>
              )}
            </div>
          </div>
        </section>
      )}
      {/* House Notes Section */}
      <section id="house-notes" style={{ 
        display: 'flex',
        padding: '112px',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '40px',
        alignSelf: 'stretch',
        backgroundColor: '#ffffff', 
        position: 'relative', 
        overflow: 'hidden' 
      }}>
        {/* Decorative Light Sage Triangle */}
        <div style={{ position: 'absolute', top: 0, right: 0, width: '120px', height: '120px', background: '#DAE4D6', clipPath: 'polygon(100% 0, 0 0, 100% 100%)', opacity: 0.8 }}></div>
        
        <div>
          <h2 style={{ fontFamily: "'Abyssinica SIL', serif", fontSize: '56px', marginBottom: '16px', fontWeight: '300', color: '#1A1A1A' }}>House Notes</h2>
          <p style={{ fontSize: '18px', color: '#4A4A4A', margin: 0, maxWidth: '600px' }}>A few gentle guidelines to keep everything running smoothly.</p>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '800px', width: '100%' }}>
          {/* Guideline 1 */}
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <div style={{ flexShrink: 0, width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="29" height="26" viewBox="0 0 29 26" fill="none" style={{ transform: 'scale(0.85)' }}>
                <path d="M13.8081 23.8581C13.991 23.8581 14.1786 23.8173 14.3708 23.7356C14.563 23.654 14.7184 23.5542 14.8369 23.4364L25.7499 12.5837C26.1017 12.2338 26.3733 11.8766 26.5646 11.5119C26.755 11.1454 26.8502 10.7436 26.8502 10.3065C26.8502 9.86389 26.755 9.43425 26.5646 9.01761C26.3733 8.60004 26.1017 8.21958 25.7499 7.87625L20.5006 2.6566C20.1544 2.30677 19.7984 2.0502 19.4325 1.88688C19.0677 1.72356 18.6626 1.6419 18.2175 1.6419C17.778 1.6419 17.3697 1.72356 16.9927 1.88688C16.6156 2.0502 16.2606 2.30631 15.9274 2.65521L14.7068 3.86895L17.2964 6.45094C17.5745 6.72282 17.7822 7.03182 17.9193 7.37794C18.0556 7.72407 18.1237 8.07529 18.1237 8.43162C18.1237 9.15634 17.8853 9.75578 17.4084 10.23C16.9315 10.7041 16.3291 10.9408 15.6012 10.9398C15.242 10.9398 14.8915 10.8855 14.55 10.777C14.2084 10.6684 13.9009 10.4782 13.6275 10.2063L11.5684 8.16855C11.4069 8.00801 11.2007 7.92775 10.9496 7.92775C10.6977 7.92775 10.491 8.00801 10.3295 8.16855L4.90522 13.5622C4.76431 13.7032 4.65839 13.8633 4.58747 14.0424C4.51654 14.2215 4.48108 14.4024 4.48108 14.5852C4.48108 14.9137 4.587 15.1842 4.79884 15.3967C5.00974 15.6101 5.28038 15.7168 5.61073 15.7168C5.79364 15.7168 5.98122 15.676 6.17346 15.5944C6.3657 15.5118 6.52108 15.4116 6.6396 15.2937L10.5801 11.3755C10.7107 11.2456 10.8703 11.1746 11.0588 11.1625C11.2473 11.1505 11.4181 11.2215 11.5712 11.3755C11.7205 11.524 11.7951 11.6882 11.7951 11.8682C11.7951 12.0482 11.7205 12.2125 11.5712 12.361L7.63767 16.2792C7.49582 16.4202 7.38944 16.5803 7.31851 16.7594C7.24852 16.9394 7.21353 17.1204 7.21353 17.3022C7.21353 17.6131 7.32365 17.878 7.54388 18.097C7.76412 18.316 8.03055 18.426 8.34318 18.4269C8.52609 18.4269 8.71366 18.3856 8.90591 18.303C9.09815 18.2204 9.25353 18.1207 9.37205 18.0037L13.6359 13.7724C13.7665 13.6415 13.9257 13.5701 14.1132 13.558C14.3008 13.5459 14.4716 13.6169 14.6256 13.771C14.7749 13.9194 14.8495 14.0837 14.8495 14.2637C14.8495 14.4437 14.7749 14.608 14.6256 14.7564L10.3701 18.9962C10.2469 19.114 10.1452 19.2685 10.065 19.4597C9.9847 19.6508 9.94457 19.8373 9.94457 20.0192C9.94457 20.3292 10.0552 20.5936 10.2763 20.8126C10.4975 21.0335 10.7639 21.1439 11.0756 21.1439C11.2585 21.1439 11.4405 21.1086 11.6216 21.0381C11.8026 20.9676 11.9631 20.8618 12.1031 20.7207L16.3683 16.4894C16.499 16.3585 16.6581 16.2871 16.8457 16.275C17.0333 16.2639 17.2045 16.3349 17.3594 16.488C17.5078 16.6364 17.582 16.8007 17.582 16.9807C17.582 17.1607 17.5073 17.325 17.358 17.4734L13.0956 21.7118C12.9546 21.8528 12.8487 22.0222 12.7778 22.2198C12.7069 22.4175 12.6714 22.598 12.6714 22.7613C12.6714 23.0898 12.7876 23.3547 13.02 23.5561C13.2523 23.7574 13.5155 23.8581 13.8095 23.8581M13.8011 25.25C13.0816 25.25 12.4656 24.9883 11.9533 24.465C11.441 23.9416 11.2161 23.2948 11.2786 22.5247C10.4854 22.5339 9.82512 22.2987 9.29785 21.819C8.77059 21.3392 8.52002 20.6692 8.54615 19.809C7.682 19.8183 7.00075 19.5724 6.50242 19.0713C6.00408 18.5703 5.77731 17.9105 5.82211 17.092C5.04381 17.1013 4.39242 16.8833 3.86796 16.4379C3.34443 15.9943 3.08266 15.3763 3.08266 14.5838C3.08266 14.2266 3.15219 13.8693 3.29123 13.5121C3.43028 13.1539 3.63559 12.8393 3.90715 12.5684L9.35945 7.14689C9.78873 6.72097 10.3179 6.508 10.9468 6.508C11.5758 6.508 12.105 6.72143 12.5342 7.14828L14.5654 9.16793C14.6839 9.29135 14.8304 9.39296 15.0049 9.47276C15.1794 9.55256 15.3759 9.592 15.5942 9.59107C15.8938 9.59107 16.1584 9.48715 16.3879 9.27929C16.6175 9.07143 16.7328 8.80047 16.7337 8.46641C16.7337 8.24928 16.6936 8.05441 16.6133 7.88181C16.5331 7.70829 16.4313 7.5626 16.3081 7.44476L11.4928 2.6566C11.1456 2.30677 10.7849 2.0502 10.4107 1.88688C10.0365 1.72356 9.62681 1.6419 9.18167 1.6419C8.74213 1.6419 8.34271 1.72356 7.98343 1.88688C7.62507 2.0502 7.26999 2.30677 6.91816 2.6566L2.65572 6.90191C2.16671 7.38722 1.85222 7.97971 1.71224 8.67938C1.57226 9.37904 1.63618 10.0472 1.90401 10.6837C1.95627 10.8637 1.93294 11.0377 1.83402 11.2057C1.7351 11.3736 1.59512 11.4804 1.41408 11.5258C1.23303 11.5713 1.05339 11.5472 0.875148 11.4534C0.696904 11.3597 0.584919 11.2219 0.539191 11.04C0.237764 10.1399 0.171972 9.23103 0.341817 8.3133C0.511662 7.39558 0.950271 6.58502 1.65765 5.88165L5.8907 1.67113C6.37877 1.19046 6.8953 0.833208 7.4403 0.599368C7.98529 0.366456 8.57462 0.25 9.20827 0.25C9.84192 0.25 10.4261 0.36692 10.9608 0.60076C11.4965 0.833672 12.006 1.19046 12.4894 1.67113L13.7073 2.88348L14.9279 1.67113C15.416 1.19046 15.9279 0.833208 16.4635 0.599368C16.9992 0.366456 17.5838 0.25 18.2175 0.25C18.8511 0.25 19.4405 0.36692 19.9855 0.60076C20.5295 0.833672 21.0428 1.19046 21.5253 1.67113L26.741 6.85598C27.2235 7.33572 27.5958 7.87439 27.858 8.47198C28.1203 9.06957 28.2509 9.6834 28.25 10.3135C28.25 10.9445 28.1193 11.5258 27.858 12.0575C27.5967 12.5892 27.2244 13.0959 26.741 13.5775L15.8266 24.4204C15.5364 24.7099 15.22 24.9206 14.8775 25.0524C14.536 25.1841 14.1781 25.25 13.8011 25.25Z" fill="#5D765D" stroke="#5D765D" strokeWidth="0.5"/>
              </svg>
            </div>
            <p style={{ fontSize: '16px', color: '#4A4A4A', margin: 0, lineHeight: '1.6' }}>
              Please respect the calm and privacy of the surrounding area especially after 10pm
            </p>
          </div>

          {/* Guideline 2 */}
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <div style={{ flexShrink: 0, width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none" style={{ transform: 'scale(0.75)' }}>
                <path d="M4 6.66669H11.24C11.6789 6.66675 12.1111 6.55848 12.4981 6.35147C12.8851 6.14447 13.2151 5.84513 13.4587 5.48002L14.5413 3.85335C14.7849 3.48824 15.1149 3.18891 15.5019 2.9819C15.8889 2.77489 16.3211 2.66662 16.76 2.66669H22.744C23.3039 2.66655 23.8496 2.84266 24.3039 3.17004C24.7581 3.49742 25.0977 3.95947 25.2747 4.49069L26 6.66669M28 6.66669H10.6667" stroke="#5D765D" strokeWidth="2" strokeLinecap="round"/>
                <path d="M26 6.66669L25.1733 19.8747C25.1458 20.3102 25.1187 20.7178 25.092 21.0974M6 6.66669L6.80667 19.8627C7.012 23.0814 7.116 24.6894 7.972 25.848C8.39467 26.42 8.94 26.9027 9.572 27.2654C10.852 28 12.564 28 15.9907 28H19.3333" stroke="#5D765D" strokeWidth="2" strokeLinecap="round"/>
                <path d="M26.666 25.3334C26.666 24.2725 26.2446 23.2551 25.4944 22.5049C24.7443 21.7548 23.7269 21.3334 22.666 21.3334C21.6051 21.3334 20.5877 21.7548 19.8376 22.5049C19.0874 23.2551 18.666 24.2725 18.666 25.3334C18.666 26.3942 19.0874 27.4117 19.8376 28.1618C20.5877 28.9119 21.6051 29.3334 22.666 29.3334C23.7269 29.3334 24.7443 28.9119 25.4944 28.1618C26.2446 27.4117 26.666 26.3942 26.666 25.3334Z" stroke="#5D765D" strokeWidth="2"/>
              </svg>
            </div>
            <p style={{ fontSize: '16px', color: '#4A4A4A', margin: 0, lineHeight: '1.6' }}>
              Dispose of waste in the designated bins
            </p>
          </div>

          {/* Guideline 3 */}
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <div style={{ flexShrink: 0, width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none" style={{ transform: 'scale(0.75)' }}>
                <path d="M24.3333 25.6668V29.6668M24.3333 21.6668C24.3333 20.3335 23 19.0002 20.3333 19.0002H19C17.9391 19.0002 16.9217 18.5788 16.1716 17.8286C15.4214 17.0785 15 16.061 15 15.0002V11.6668C15 10.7828 15.3512 9.93495 15.9763 9.30983C16.6014 8.68471 17.4493 8.33352 18.3333 8.33352H19M29.6667 21.6668C29.6667 15.6668 27 14.3335 24.3333 13.6668C27 13.0002 29.6667 12.3335 29.6667 8.33352C29.6667 4.33352 26.3333 3.00018 24.3333 3.00018M29.6667 25.6668V29.6668" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M18.2 25.6669H3.8C3.35817 25.6669 3 26.025 3 26.4669V28.8669C3 29.3087 3.35817 29.6669 3.8 29.6669H18.2C18.6418 29.6669 19 29.3087 19 28.8669V26.4669C19 26.025 18.6418 25.6669 18.2 25.6669Z" stroke="#5D765D" strokeWidth="2"/>
              </svg>
            </div>
            <p style={{ fontSize: '16px', color: '#4A4A4A', margin: 0, lineHeight: '1.6' }}>
              Smoking is permitted outdoors only
            </p>
          </div>

          {/* Guideline 4 */}
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <div style={{ flexShrink: 0, width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none" style={{ transform: 'scale(0.75)' }}>
                <path d="M9.09583 3.03794L11.0177 2.45458C11.8925 2.1886 12.8335 2.25255 13.665 2.63448C14.4965 3.01642 15.1617 3.69024 15.5363 4.53017L16.7323 7.21128C17.0545 7.93355 17.1443 8.73937 16.989 9.51567C16.8337 10.292 16.4411 10.9998 15.8663 11.5398L13.7766 13.5034C13.7516 13.5284 13.7305 13.5571 13.7141 13.5885C13.4952 14.0389 13.8275 15.2418 14.8683 17.0595C16.0423 19.1083 16.9488 19.918 17.369 19.7931L20.1117 18.9473C20.8628 18.7161 21.6669 18.7276 22.4112 18.9802C23.1555 19.2327 23.8028 19.7136 24.2622 20.3555L25.9618 22.7274C26.4954 23.4722 26.7425 24.3868 26.6574 25.3014C26.5722 26.216 26.1605 27.0683 25.4987 27.7L24.0365 29.0942C23.528 29.5796 22.9105 29.9338 22.2368 30.1266C21.563 30.3194 20.853 30.345 20.1673 30.2014C16.0955 29.3474 12.4475 26.0432 9.19193 20.3613C5.9352 14.6759 4.91987 9.83406 6.22811 5.85206C6.4471 5.1854 6.82212 4.58166 7.32146 4.09185C7.8208 3.60204 8.42864 3.24056 9.09583 3.03794ZM9.59945 4.71334C9.19911 4.83486 8.83369 5.0517 8.53404 5.34555C8.2344 5.63939 8.00934 6.0016 7.87789 6.40158C6.75025 9.83289 7.66371 14.1917 10.697 19.4863C13.728 24.7773 17.0136 27.7525 20.5227 28.4875C20.9342 28.5736 21.3602 28.558 21.7644 28.4422C22.1686 28.3264 22.539 28.1138 22.844 27.8225L24.3051 26.4294C24.6615 26.0894 24.8834 25.6304 24.9294 25.138C24.9754 24.6455 24.8424 24.1529 24.5551 23.7518L22.8556 21.3787C22.6082 21.0331 22.2598 20.7742 21.8591 20.6382C21.4584 20.5022 21.0255 20.496 20.6211 20.6203L17.8715 21.4685C16.3502 21.9247 14.9193 20.6472 13.3656 17.9334C12.0492 15.6373 11.5931 13.9782 12.1557 12.8197C12.2653 12.5941 12.4112 12.3954 12.5934 12.2235L14.6831 10.2599C14.9927 9.96914 15.2042 9.58796 15.2879 9.16988C15.3716 8.75179 15.3232 8.3178 15.1497 7.92881L13.9526 5.24887C13.7508 4.79648 13.3926 4.43356 12.9448 4.22788C12.4969 4.0222 11.9901 3.98781 11.519 4.13115L9.59945 4.71334Z" fill="#5D765D" stroke="#5D765D" strokeWidth="0.5"/>
              </svg>
            </div>
            <p style={{ fontSize: '16px', color: '#4A4A4A', margin: 0, lineHeight: '1.6' }}>
              If anything needs attention, simply let us know
            </p>
          </div>
        </div>
      </section>

      {/* Local Living */}
      <section id="local" style={{ 
        backgroundColor: '#CDD7CB', 
        padding: '120px 112px', 
        position: 'relative', 
        overflow: 'hidden' 
      }}>
        {/* Top-Right Decorative Dark Green Triangle */}
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          right: 0, 
          width: '200px', 
          height: '200px', 
          background: '#4A5E4A', 
          clipPath: 'polygon(100% 0, 0 0, 100% 100%)', 
          opacity: 0.8 
        }}></div>

        <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', gap: '48px', width: '100%' }}>
            
            {/* Left Column (flex: 1) */}
            <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
              <h2 style={{ 
                fontFamily: "'Abyssinica SIL', serif", 
                fontSize: '60px', 
                fontWeight: '400', 
                color: '#1A1A1A', 
                letterSpacing: '0.6px', 
                lineHeight: '1.2',
                marginBottom: '16px' 
              }}>
                {data.local_heading || "Local Living"}
              </h2>
              
              <p style={{ 
                fontSize: '18px', 
                color: '#1A1A1A', 
                fontWeight: '500', 
                lineHeight: '1.6', 
                marginBottom: '24px', 
                maxWidth: '400px' 
              }}>
                {data.local_subheading || "You are perfectly placed to experience the best of the Riviera."}
              </p>
              
              {/* Left Bullets */}
              <ul style={{ listStyleType: 'none', padding: 0, margin: '0 0 40px 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {(data.local_bullets_left || "Beach clubs and coastal restaurants just minutes away\nLocal markets in Cogolin and Port Grimaud").split('\n').filter(Boolean).map((bullet, idx) => (
                  <li key={idx} style={{ fontSize: '14px', color: '#1A1A1A', display: 'flex', gap: '8px', alignItems: 'flex-start', lineHeight: '1.6' }}>
                    <span>•</span>
                    <span>{bullet.trim().replace(/^•\s*/, '')}</span>
                  </li>
                ))}
              </ul>
              
              {/* Image 1: Waiter */}
              <div style={{ width: '100%', height: '240px', borderRadius: '24px', overflow: 'hidden', position: 'relative', boxShadow: '0 8px 30px rgba(0,0,0,0.06)' }}>
                <img 
                  src={getImageUrl(data.local_image) || `${(process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')}/media/original_images/tamara-malaniy-09PYGQ1Pigo-unsplash.jpg`} 
                  alt="Waiter" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>
              
              <div style={{ height: '40px' }}></div>
              
              {/* Image 3: Vineyard */}
              <div style={{ width: '100%', height: '340px', borderRadius: '24px', overflow: 'hidden', position: 'relative', boxShadow: '0 8px 30px rgba(0,0,0,0.06)' }}>
                <img 
                  src={getImageUrl(data.local_image_3) || `${(process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')}/media/original_images/jens-peter-olesen-MaJaEv18eqI-unsplash.jpg`} 
                  alt="Vineyard" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>
            </div>
            
            {/* Right Column (flex: 1.3) */}
            <div style={{ flex: '1.3', display: 'flex', flexDirection: 'column' }}>
              {/* Image 2: Night Market */}
              <div style={{ width: '100%', height: '380px', borderRadius: '24px', overflow: 'hidden', position: 'relative', boxShadow: '0 8px 30px rgba(0,0,0,0.06)' }}>
                <img 
                  src={getImageUrl(data.local_image_2) || `${(process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')}/media/original_images/jimmy-nilsson-masth-xuRnuwaKw7Y-unsplash.jpg`} 
                  alt="Night Market" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>
              
              <div style={{ height: '40px' }}></div>
              
              {/* Image 4: Canal */}
              <div style={{ width: '100%', height: '220px', borderRadius: '24px', overflow: 'hidden', position: 'relative', boxShadow: '0 8px 30px rgba(0,0,0,0.06)' }}>
                <img 
                  src={getImageUrl(data.local_image_4) || `${(process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')}/media/original_images/ludovic-gauthier-AZijeluagac-unsplash.jpg`} 
                  alt="Canal" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>
              
              {/* Right Bullets */}
              <ul style={{ listStyleType: 'none', padding: 0, margin: '16px 0 0 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {(data.local_bullets_right || "Vineyards and wine tasting experiences nearby\nSaint-Tropez for dining, shopping and atmosphere").split('\n').filter(Boolean).map((bullet, idx) => (
                  <li key={idx} style={{ fontSize: '14px', color: '#1A1A1A', display: 'flex', gap: '8px', alignItems: 'flex-start', lineHeight: '1.6' }}>
                    <span>•</span>
                    <span>{bullet.trim().replace(/^•\s*/, '')}</span>
                  </li>
                ))}
              </ul>
            </div>
            
          </div>
        </div>
      </section>

      {/* During Your Stay */}
      <section id="support" style={{ 
        backgroundColor: '#FFFFFF', 
        padding: '112px', 
        display: 'flex',
        alignItems: 'center',
        gap: '60px',
        alignSelf: 'stretch'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', width: '100%', alignItems: 'center', gap: '60px' }}>
          
          {/* Left Column - Contact Details (flex: 1.2) */}
          <div style={{ flex: '1.2', display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ 
              fontFamily: "'Abyssinica SIL', serif", 
              fontSize: '60px', 
              fontWeight: '400', 
              color: '#1A1A1A', 
              letterSpacing: '0.6px', 
              lineHeight: '1.2',
              marginBottom: '24px' 
            }}>
              {data.support_heading || "During Your Stay"}
            </h2>
            
            <p style={{ 
              fontSize: '18px', 
              color: '#4A4A4A', 
              lineHeight: '1.6', 
              marginBottom: '40px',
              maxWidth: '480px'
            }}>
              {data.support_subheading || "We are here to support you, without ever being intrusive."}
            </p>
            
            {/* Phone Info Container */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span style={{ 
                  fontFamily: "'Abyssinica SIL', serif", 
                  fontSize: '20px', 
                  color: '#1A1A1A', 
                  fontWeight: '400' 
                }}>
                  {data.support_label || "Phone"}
                </span>
              </div>
              
              <p style={{ 
                fontSize: '16px', 
                fontWeight: '700', 
                color: '#1A1A1A', 
                margin: '12px 0 0 0' 
              }}>
                {data.support_name || "Nichola Anders"}
              </p>
              
              <a href={`tel:${data.support_phone || "+33609065188"}`} style={{ 
                fontSize: '16px', 
                color: '#1A1A1A', 
                textDecoration: 'underline', 
                marginTop: '4px',
                fontWeight: '500'
              }}>
                {data.support_phone || "+33609065188"}
              </a>
              
              <p style={{ 
                fontSize: '13px', 
                fontStyle: 'italic', 
                color: '#666', 
                margin: '24px 0 0 0' 
              }}>
                {data.support_note || "* WhatsApp is usually the quickest way to reach us."}
              </p>
            </div>
          </div>
          
          {/* Right Column - Image (flex: 1.5) */}
          <div style={{ flex: '1.5', width: '100%', height: '480px', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 8px 30px rgba(0,0,0,0.06)' }}>
            <img 
              src={getImageUrl(data.support_image) || `${(process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')}/media/original_images/ouside12.webp`} 
              alt="Support Outdoor Sofa Set" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </div>
          
        </div>
      </section>

      {/* Departure */}
      {(() => {
        const DEPARTURE_ICONS = [
          // Item 1: Clock (famicons time outline)
          <svg key="clock" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M16 2C8.27083 2 2 8.27083 2 16C2 23.7292 8.27083 30 16 30C23.7292 30 30 23.7292 30 16C30 8.27083 23.7292 2 16 2Z" stroke="#5D765D" strokeWidth="2" strokeMiterlimit="10"/>
            <path d="M16 5V16H23" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>,
          // Item 2: Sparkle (proicons-sparkle)
          <svg key="sparkle" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M14.8348 2.79285C15.2514 1.73572 16.7486 1.73572 17.1652 2.79285L20.3711 10.9211C20.4339 11.0812 20.529 11.2267 20.6505 11.3485C20.7721 11.4703 20.9174 11.5658 21.0774 11.6289L29.2072 14.8348C30.2643 15.2514 30.2643 16.7486 29.2072 17.1652L21.0789 20.3711C20.9188 20.4339 20.7733 20.529 20.6515 20.6505C20.5297 20.7721 20.4342 20.9174 20.3711 21.0774L17.1652 29.2072C16.7486 30.2643 15.2514 30.2643 14.8348 29.2072L11.6289 21.0789C11.5661 20.9188 11.471 20.7733 11.3495 20.6515C11.2279 20.5297 11.0826 20.4342 10.9226 20.3711L2.79285 17.1652C1.73572 16.7486 1.73572 15.2514 2.79285 14.8348L10.9211 11.6289C11.0812 11.5661 11.2267 11.471 11.3485 11.3495C11.4703 11.2279 11.5658 11.0826 11.6289 10.9226L14.8348 2.79285Z" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M5.42836 7.38578C6.50955 7.38578 7.38602 6.5093 7.38602 5.42812C7.38602 4.34693 6.50955 3.47046 5.42836 3.47046C4.34718 3.47046 3.4707 4.34693 3.4707 5.42812C3.4707 6.5093 4.34718 7.38578 5.42836 7.38578Z" fill="#5D765D"/>
            <path d="M26.9626 28.529C27.8276 28.529 28.5287 27.8278 28.5287 26.9629C28.5287 26.0979 27.8276 25.3967 26.9626 25.3967C26.0977 25.3967 25.3965 26.0979 25.3965 26.9629C25.3965 27.8278 26.0977 28.529 26.9626 28.529Z" fill="#5D765D"/>
          </svg>,
          // Item 3: Key (solar:key-broken)
          <svg key="key" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M28.0893 6.66675C28.8786 7.94408 29.3333 9.44808 29.3333 11.0574C29.3333 15.6921 25.5599 19.4494 20.9066 19.4494C20.0586 19.4494 18.1253 19.2547 17.1853 18.4734L16.0093 19.6441C15.0293 20.6201 15.8133 20.6201 16.2053 21.4001C16.2053 21.4001 17.1853 22.7667 16.2053 24.1334C15.6173 24.9134 13.9706 26.0054 12.0906 24.1334L11.6986 24.5227C11.6986 24.5227 12.8733 25.8894 11.8946 27.2561C11.3066 28.0361 9.73861 28.8161 8.36661 27.4507L6.99594 28.8161C6.05461 29.7534 4.90528 29.2067 4.44928 28.8161L3.27194 27.6454C2.17461 26.5521 2.81461 25.3681 3.27194 24.9121L13.4613 14.7654C13.4613 14.7654 12.4813 13.2054 12.4813 11.0587C12.4813 6.42408 16.2546 2.66675 20.9079 2.66675C21.9999 2.66675 23.0426 2.87341 23.9999 3.24941" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M23.8474 11.0589C23.8457 11.8366 23.5351 12.5818 22.984 13.1306C22.433 13.6794 21.6865 13.987 20.9087 13.9855C20.5235 13.9864 20.1419 13.9114 19.7857 13.7648C19.4295 13.6182 19.1056 13.4029 18.8326 13.1311C18.5596 12.8593 18.3428 12.5365 18.1946 12.1809C18.0464 11.8253 17.9696 11.4441 17.9688 11.0589C17.9694 10.6735 18.0461 10.2921 18.1942 9.93643C18.3423 9.58072 18.5591 9.25768 18.8321 8.98578C19.1052 8.71387 19.4291 8.49842 19.7854 8.35173C20.1417 8.20504 20.5234 8.12999 20.9087 8.13087C21.294 8.13017 21.6755 8.20534 22.0317 8.35211C22.3879 8.49888 22.7116 8.71436 22.984 8.98625C23.2574 9.25814 23.474 9.58111 23.6221 9.93673C23.7702 10.2924 23.8467 10.6737 23.8474 11.0589Z" stroke="#5D765D" strokeWidth="2"/>
          </svg>,
          // Item 4: Home Heart (mage:home-heart)
          <svg key="home-heart" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M26.1782 9.47991L17.5462 4.11991C17.0739 3.82504 16.5283 3.6687 15.9716 3.6687C15.4148 3.6687 14.8692 3.82504 14.3969 4.11991L5.76624 9.51057C5.2755 9.82004 4.88603 10.2663 4.64579 10.7944C4.40556 11.3225 4.32507 11.9093 4.41424 12.4826L6.6409 25.8519C6.7586 26.5518 7.12276 27.1865 7.66757 27.6413C8.21238 28.0961 8.90192 28.3411 9.61157 28.3319H22.3876C23.0974 28.3414 23.7873 28.0966 24.3324 27.6418C24.8775 27.1869 25.2418 26.552 25.3596 25.8519L27.5862 12.4826C27.5862 12.4826 27.6758 11.8988 27.5862 12.4826C27.5862 12.4826 27.6758 11.8988 27.5862 12.4826" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16.0016 14.4238C14.8096 11.7251 12.0376 11.4865 10.7483 12.6638C9.69628 13.6065 9.19095 15.8705 10.1509 17.9545C11.8069 21.5371 16.0016 23.4185 16.0016 23.4185C16.0016 23.4185 20.1963 21.5371 21.8523 17.9545C22.8123 15.8705 22.3069 13.6078 21.2563 12.6625C19.9656 11.4865 17.1936 11.7251 16.0016 14.4238Z" stroke="#5D765D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ];

        const departureText = data.departure_text || "";
        const departureLines = departureText.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
        
        const subheading = departureLines[0] || "When it’s time to leave, we keep things simple.";
        const listItems = departureLines.length > 1 ? departureLines.slice(1) : [
          "Check-out time is 10am",
          "Please ensure the house is left tidy",
          "Return keys to all the doors.",
          "Take a final moment to enjoy the space before you go"
        ];

        return (
          <section style={{ 
            backgroundColor: '#F4F6F2', 
            padding: '120px 112px', 
            position: 'relative', 
            overflow: 'hidden' 
          }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', gap: '80px', alignItems: 'center' }}>
              
              {/* Left Column: Image */}
              <div style={{ flex: '1.2', width: '100%', height: '480px', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 8px 30px rgba(0,0,0,0.06)' }}>
                <img 
                  src={getImageUrl(data.departure_image) || getImageUrl(data.support_image) || `${(process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')}/media/original_images/ouside12.webp`} 
                  alt="Departure Patio View" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>

              {/* Right Column: Departure Text & List */}
              <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                <h2 style={{ 
                  fontFamily: "'Abyssinica SIL', serif", 
                  fontSize: '60px', 
                  fontWeight: '400', 
                  color: '#1A1A1A', 
                  letterSpacing: '0.6px', 
                  lineHeight: '1.2',
                  marginBottom: '24px' 
                }}>
                  {data.departure_heading || "Departure"}
                </h2>
                
                <p style={{ 
                  fontSize: '18px', 
                  color: '#4A4A4A', 
                  lineHeight: '1.6', 
                  marginBottom: '40px',
                  maxWidth: '480px'
                }}>
                  {subheading}
                </p>
                
                {/* Bullet list with high-fidelity SVGs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                  {listItems.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                      <div style={{ flexShrink: 0, width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {DEPARTURE_ICONS[idx % DEPARTURE_ICONS.length]}
                      </div>
                      <span style={{ 
                        fontSize: '16px', 
                        color: '#1A1A1A', 
                        fontWeight: '500',
                        lineHeight: '1.4'
                      }}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          </section>
        );
      })()}
      
      <style jsx global>{`
        .property-details-page h2 {
          letter-spacing: -1px;
        }
        .property-details-page p {
          font-family: 'Noto Sans', sans-serif;
        }
      `}</style>
    </main>
  );
}
