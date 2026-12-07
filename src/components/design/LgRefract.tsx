/** The hero card's "liquid glass" refraction (main.css: `.qf3.hm::before { backdrop-filter: url(#lg-refract) }`), from the design. */
const MAP = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJEAAADcCAYAAABwHkORAAAEO0lEQVR42u3ZwW6jSBSG0b+g8t7zmv0gsWJTULMAYky6R8rMZhTOJ5VMrHYW7qN7sVN+/fqrt5pMNZnekkdN7jX52M5tTG49ee/JLckU/fQeWf+v30tyK8ltTj7aeu4tebRkmpKpJa0ltbbtlSXpJVlKMpdk3H5bX5Let+P9vURlP2U9GZJ5SNq8nZZM2+OKaFpfkKxIekkeU7Is69kREXRBTBuiYVhPH5KpbBNom0TzlNS3KSkHJPf7E9AnpA7SZQEdEA1DUoZkGtZ11qZ9Ej2SsqyQ7vdknpP5NIV2SLrWShvKimafRuN2hnGdSG1K5pbUek/KnEyPbfLMhyl0BGQSXU7RyyQ6TqRxxdX6jugjyfh1he2IXm6sIbrOjXU53ROd1tpwuNmu9WP9SPcFzo5nAejykIbn4xlUS1LH27a2Dqvrc5Wd15kud3P9ss52SIfn5pLUfntdV8tpfVllJtHLajtOpu3U/v78IvH4peL5WheGdAT1m+ua23NV7Vb+EU7x5v74+p9BfSFQkvqdP4bxcw0/3108g7dN/zWIBJEgEkQSRIJIEAkiCSJBJIgEkQSRIBJEgkiCSBAJIkEkQSSIBJEgkiASRIJIEEkQCSJBJIgkiASRIBJEEkSCSBAJIgkiQSSIBJEEkSASRIJIgkgQCSJBJEEkiASRIJIgEkSCSBBJEAkiQSSIJIgEkSASRBJEgkgQCSIJIkEkiASRBJEgEkSCSIJIEAkiQSRBJIgEkSCSIBJEgkgQSRAJIkEkiCSIBJEgEkQSRIJIEAkiCSJBJIgEkQSRIBJEgkiCSBAJIkEkQSSIBJEgkiASRIJIEEkQCSJBJIi8BYJIEAkiCSJBJIgEkQSRIBJEgkiCSBAJIkEkQSSIBJEgkiASRIJIEEkQCSJBJIgkiASRIBJEEkSCSBAJIgkiQSSIBJEEkSASRIJIgkgQCSJBJEEkiASRIJIgEkSCSBBJEAkiQSSIJIgEkSASRBJEgkj/++q3X9G9aT++8l1Ejz+8qPzBD0Q/3k8p3xggPam5PcGUsl6Xw/W/kakf1Aan9/Xs15+gelLL+wrm8wynn8sJlK7jp//hLK8/13J7BTScIR2uda0B9Ds0y/L1uTrf1o9ow7CeUp7XQ3k+ZxJdcxItG5z9sR+ulyUZk9T2kQzzAc6wTZ/hN5MIpGuussP0WU6njhuiuSVD3xCNr5PofI+ki62y0yRalmSZtylU1i+JaruviMq0ra/xdSrtkEyhi66zM6ANUe9JfUvKnNT2SFpL2pQMUzIO6zmutcE6u+z90HGNzdtZluTtLSk9KUtSpymZp2RqyTQdJtLwerNtlV1zpZ2nUO8roP0flZ7UNj0n0dTW09vzZrv4dHb5m+sdUBmTt5r08vyusSSpra2IpnnDNK9nbknauvM+b6y9r9eZQsdvqcdkrOsfWueSLGWFtIP4G4ljBo3zB217AAAAAElFTkSuQmCC'

export function LgRefract() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="lg-refract" x="0" y="0" width="100%" height="100%" filterUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
          <feImage href={MAP} x="0" y="0" width="290" height="440" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="64" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  )
}
