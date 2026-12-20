import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './index.module.css';

const sections = [
  {title: 'Адміністратор', to: '/site1', icon: '/img/system.png'},
  {title: 'Касова дисципліна', to: '/site2', icon: '/img/takeover.png'},
  {title: 'Лікар', to: '/site3', icon: '/img/primary-care.png'},
  {title: 'Реєстратура', to: '/site4', icon: '/img/reception.png'},
  {title: 'Склад', to: '/site5', icon: '/img/shelves.png'},
];

function SectionCard({item}) {
  const iconSrc = useBaseUrl(item.icon);

  return (
    <Link key={item.to} to={item.to} className={styles.card}>
      <img src={iconSrc} alt="" />
      <h2>{item.title}</h2>
    </Link>
  );
}

export default function Home() {
  return (
    <Layout title="Головна" description="Портал документації">
      <main className={styles.container}>
        <h1 className={styles.heading}>Оберіть розділ</h1>
        <div className={styles.grid}>
          {sections.map((item) => (
            <SectionCard key={item.to} item={item} />
          ))}
        </div>
      </main>
    </Layout>
  );
}