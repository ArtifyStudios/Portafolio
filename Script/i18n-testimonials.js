/*
  Artify Studios · Traducciones de la sección de testimonios (en · fr · pt · zh · ja)
  - Se carga ANTES de i18n.js y agrega sus textos a window.ARTIFY_I18N_EXTRA,
    que i18n.js mezcla con el diccionario de cada idioma sin pisar lo que ya exista.
  - La clave es el texto en español tal como está en TESTIMONIALS (script.js).
  - Para una opinión nueva: agrega su texto (y su cargo/etiqueta si son nuevos) aquí abajo.
  - Los nombres de las personas no se traducen.
*/
(function () {
  'use strict';

  var LANGS = ['en', 'fr', 'pt', 'zh', 'ja'];

  // Comillas con las que se muestra cada opinión (en español: “ ”)
  var QUOTES = {
    en: ['\u201C', '\u201D'],
    fr: ['\u00AB\u00A0', '\u00A0\u00BB'],
    pt: ['\u201C', '\u201D'],
    zh: ['\u201C', '\u201D'],
    ja: ['\u300C', '\u300D']
  };

  // ---------- Opiniones ----------
  // (la de Nicolas Barbosa Santana está escrita en inglés: en "en" se queda tal cual)
  var TEXTS = {
    'Mucha creatividad y seriedad en la entrega de sus trabajos. Si quieres darle una excelente imagen corporativa a tu organización, recomiendo a Artify.': {
      en: 'A lot of creativity and professionalism in the delivery of their work. If you want to give your organization an excellent corporate image, I recommend Artify.',
      fr: 'Beaucoup de créativité et de sérieux dans la livraison de leurs travaux. Si vous voulez donner une excellente image d’entreprise à votre organisation, je recommande Artify.',
      pt: 'Muita criatividade e seriedade na entrega dos trabalhos. Se você quer dar uma excelente imagem corporativa à sua organização, recomendo a Artify.',
      zh: '他们交付的作品充满创意，态度也非常严谨。如果你想为自己的机构打造出色的企业形象，我推荐 Artify。',
      ja: '作品の納品において、創造性と誠実さが際立っていました。組織に優れたコーポレートイメージを与えたいなら、Artifyをおすすめします。'
    },
    'Necesitábamos un logo y terminamos con una identidad completa. Cada propuesta tenía un porqué detrás y eso se nota en el resultado final.': {
      en: 'We needed a logo and ended up with a complete identity. Every proposal had a reason behind it, and it shows in the final result.',
      fr: 'Nous avions besoin d’un logo et nous avons fini avec une identité complète. Chaque proposition avait une raison d’être, et cela se voit dans le résultat final.',
      pt: 'Precisávamos de um logo e acabamos com uma identidade completa. Cada proposta tinha um porquê por trás, e isso se nota no resultado final.',
      zh: '我们只需要一个标志，最终却得到了一整套完整的品牌形象。每个方案背后都有其理由，这一点在最终成果中体现得淋漓尽致。',
      ja: 'ロゴが必要だっただけなのに、最終的には完全なアイデンティティが出来上がりました。どの提案にも理由があり、それが最終的な仕上がりにしっかり表れています。'
    },
    'Los renders de nuestro producto parecen sacados de una campaña internacional. Nos ahorraron una sesión de fotos completa.': {
      en: 'The renders of our product look like they came from an international campaign. They saved us an entire photo shoot.',
      fr: 'Les rendus de notre produit semblent tirés d’une campagne internationale. Ils nous ont épargné une séance photo complète.',
      pt: 'Os renders do nosso produto parecem saídos de uma campanha internacional. Eles nos pouparam uma sessão de fotos inteira.',
      zh: '我们产品的渲染图看起来就像出自国际广告大片，帮我们省下了一整场摄影拍摄。',
      ja: '私たちの製品のレンダリングは、まるで国際的なキャンペーンから抜き出したようです。撮影一回分を丸ごと節約できました。'
    },
    'Me impresionó el nivel de profesionalismo y creatividad del equipo. Desde el primer contacto mostraron empatía, organización y dominio técnico. El resultado final superó nuestras expectativas y fue clave para lanzar nuestra marca al mercado.': {
      en: 'I was impressed by the team’s level of professionalism and creativity. From the first contact they showed empathy, organization and technical mastery. The final result exceeded our expectations and was key to launching our brand to the market.',
      fr: 'Le niveau de professionnalisme et de créativité de l’équipe m’a impressionnée. Dès le premier contact, ils ont fait preuve d’empathie, d’organisation et de maîtrise technique. Le résultat final a dépassé nos attentes et a été essentiel pour lancer notre marque sur le marché.',
      pt: 'Fiquei impressionada com o nível de profissionalismo e criatividade da equipe. Desde o primeiro contato, demonstraram empatia, organização e domínio técnico. O resultado final superou nossas expectativas e foi fundamental para lançar nossa marca no mercado.',
      zh: '团队的专业水准和创意给我留下了深刻印象。从第一次接触起，他们就展现出同理心、条理性和扎实的技术功底。最终成果超出了我们的预期，对我们品牌的上市起到了关键作用。',
      ja: 'チームのプロ意識と創造性の高さに感銘を受けました。最初の連絡から、共感力、段取りの良さ、そして高い技術力を示してくれました。最終的な成果は期待を上回り、ブランドを市場に送り出すうえで大きな鍵となりました。'
    },
    'It is a great company, produces good logos and performs a very effective accompaniment. This company not only designs logos, also produce a great high quality brand design, also have other services just like photo montages and a very good 3D design, i recommend this company because helps me to start with my new company.': {
      fr: 'C’est une excellente entreprise : elle produit de bons logos et offre un accompagnement très efficace. Elle ne se contente pas de concevoir des logos, elle réalise aussi une identité de marque de grande qualité, et propose d’autres services comme les photomontages et un très bon design 3D. Je recommande cette entreprise car elle m’aide à lancer ma nouvelle entreprise.',
      pt: 'É uma ótima empresa: cria bons logos e oferece um acompanhamento muito eficaz. Ela não só desenha logos, como também produz um design de marca de alta qualidade, e ainda oferece outros serviços, como fotomontagens e um ótimo design 3D. Recomendo esta empresa porque ela me ajuda a começar minha nova empresa.',
      zh: '这是一家很棒的公司，logo 做得好，而且提供非常有效的陪伴式服务。他们不仅设计 logo，还能做出高品质的品牌设计，同时还提供照片合成和出色的 3D 设计等其他服务。我推荐这家公司，因为它帮助我顺利开启了我的新公司。',
      ja: '素晴らしい会社で、良いロゴを作り、とても効果的なサポートをしてくれます。ロゴをデザインするだけでなく、高品質なブランドデザインも手がけ、フォトモンタージュや非常に優れた3Dデザインといった他のサービスも提供しています。新しい会社を立ち上げる助けになってくれたので、この会社をおすすめします。'
    },
    'Comunicación clara en todo momento, avances constantes y cero sorpresas. Da gusto trabajar con alguien que respeta los tiempos del cliente.': {
      en: 'Clear communication at all times, constant progress and zero surprises. It’s a pleasure to work with someone who respects the client’s time.',
      fr: 'Communication claire à chaque instant, avancées constantes et aucune surprise. C’est un plaisir de travailler avec quelqu’un qui respecte les délais du client.',
      pt: 'Comunicação clara o tempo todo, avanços constantes e nenhuma surpresa. É um prazer trabalhar com alguém que respeita os prazos do cliente.',
      zh: '全程沟通清晰，进度稳步推进，没有任何意外。能与一位尊重客户时间的伙伴合作，真是一件愉快的事。',
      ja: '常に明確なコミュニケーション、着実な進捗、そして予想外の事態はゼロ。クライアントの時間を尊重してくれる方と仕事ができて嬉しいです。'
    },
    'La animación explicó en 40 segundos lo que nos tomaba una reunión entera. Nuestros inversionistas quedaron fascinados.': {
      en: 'The animation explained in 40 seconds what used to take us an entire meeting. Our investors were fascinated.',
      fr: 'L’animation a expliqué en 40 secondes ce qui nous prenait toute une réunion. Nos investisseurs ont été fascinés.',
      pt: 'A animação explicou em 40 segundos o que levava uma reunião inteira. Nossos investidores ficaram fascinados.',
      zh: '这支动画用 40 秒讲清楚了我们原本需要开一整场会议才能说明的内容，投资人都被深深吸引。',
      ja: '私たちが会議丸ごと一回分かけて説明していた内容を、アニメーションは40秒で伝えてくれました。投資家たちも魅了されていました。'
    },
    'Artify Studios no solo cumplió con lo prometido, sino que también aportó ideas valiosas que mejoraron mucho nuestro proyecto. El resultado en 3D fue espectacular, con una calidad visual que realmente marca la diferencia.': {
      en: 'Artify Studios not only delivered on what they promised, but also contributed valuable ideas that greatly improved our project. The 3D result was spectacular, with a visual quality that truly makes the difference.',
      fr: 'Artify Studios a non seulement tenu ses promesses, mais a aussi apporté des idées précieuses qui ont beaucoup amélioré notre projet. Le résultat en 3D était spectaculaire, avec une qualité visuelle qui fait vraiment la différence.',
      pt: 'A Artify Studios não só cumpriu o que prometeu, como também trouxe ideias valiosas que melhoraram muito o nosso projeto. O resultado em 3D foi espetacular, com uma qualidade visual que realmente faz a diferença.',
      zh: 'Artify Studios 不仅兑现了承诺，还提出了很多宝贵的想法，极大地提升了我们的项目。3D 成果非常出色，视觉质量真正与众不同。',
      ja: 'Artify Studiosは約束を果たしてくれただけでなく、プロジェクトを大きく向上させる価値あるアイデアも提案してくれました。3Dの仕上がりは素晴らしく、視覚的なクオリティが本当に違いを生み出しています。'
    },
    'El nivel de detalle en cada escena animada fue impresionante. Nos entregaron exactamente lo que queríamos, incluso antes del plazo acordado. Altamente recomendados para proyectos que requieren alto nivel técnico y estético.': {
      en: 'The level of detail in every animated scene was impressive. They delivered exactly what we wanted, even ahead of the agreed deadline. Highly recommended for projects that require a high technical and aesthetic standard.',
      fr: 'Le niveau de détail de chaque scène animée était impressionnant. Ils nous ont livré exactement ce que nous voulions, même avant le délai convenu. Fortement recommandés pour les projets exigeant un haut niveau technique et esthétique.',
      pt: 'O nível de detalhe em cada cena animada foi impressionante. Entregaram exatamente o que queríamos, até antes do prazo combinado. Altamente recomendados para projetos que exigem alto nível técnico e estético.',
      zh: '每一个动画场景的细节水准都令人惊叹。他们交付的正是我们想要的，甚至提前于约定期限。强烈推荐给对技术和美学要求很高的项目。',
      ja: 'アニメーションの各シーンの細部へのこだわりは見事でした。私たちが求めていたものをそのまま、しかも合意した納期より前に納品してくれました。高い技術力と美的センスが求められるプロジェクトに強くおすすめします。'
    },
    'Pasamos de un plano a poder recorrer el proyecto antes de construirlo. Los clientes lo entienden a la primera.': {
      en: 'We went from a floor plan to being able to walk through the project before building it. Clients understand it right away.',
      fr: 'Nous sommes passés d’un plan à la possibilité de parcourir le projet avant de le construire. Les clients le comprennent du premier coup.',
      pt: 'Passamos de uma planta a poder percorrer o projeto antes de construí-lo. Os clientes entendem de primeira.',
      zh: '我们从一张平面图出发，在建成之前就能在项目中“漫步”。客户一看就懂。',
      ja: '図面の段階から、建てる前にプロジェクトの中を歩いて見て回れるようになりました。クライアントも一目で理解してくれます。'
    },
    'Pedimos un montaje fotográfico para una campaña y el resultado fue tan realista que nadie notó que era digital.': {
      en: 'We asked for a photo montage for a campaign and the result was so realistic that nobody noticed it was digital.',
      fr: 'Nous avons demandé un photomontage pour une campagne et le résultat était si réaliste que personne n’a remarqué qu’il était numérique.',
      pt: 'Pedimos uma montagem fotográfica para uma campanha e o resultado foi tão realista que ninguém percebeu que era digital.',
      zh: '我们为一次宣传活动定制了照片合成，效果逼真到没有人发现那是数字制作的。',
      ja: 'キャンペーン用にフォトモンタージュを依頼したところ、あまりにリアルで、誰もデジタルだと気づきませんでした。'
    },
    'La capacidad de Artify Studios para convertir ideas abstractas en visualizaciones concretas es asombrosa. Su trabajo fue fundamental para que nuestro proyecto obtuviera visión 3D.': {
      en: 'Artify Studios’ ability to turn abstract ideas into concrete visualizations is amazing. Their work was essential for our project to gain 3D vision.',
      fr: 'La capacité d’Artify Studios à transformer des idées abstraites en visualisations concrètes est étonnante. Leur travail a été essentiel pour que notre projet obtienne sa vision 3D.',
      pt: 'A capacidade da Artify Studios de transformar ideias abstratas em visualizações concretas é impressionante. O trabalho deles foi fundamental para que nosso projeto obtivesse visão 3D.',
      zh: 'Artify Studios 能将抽象的想法转化为具体的可视化效果，这一点令人惊叹。他们的工作对我们的项目获得 3D 视觉呈现至关重要。',
      ja: 'Artify Studiosは、抽象的なアイデアを具体的なビジュアライゼーションに変える力が驚くほど優れています。彼らの仕事は、私たちのプロジェクトが3Dのビジョンを得るうえで欠かせませんでした。'
    }
  };

  // ---------- Etiquetas, cargos y textos sueltos ----------
  var LABELS = {
    // etiquetas de cada tarjeta
    'Branding':          { en: 'Branding', fr: 'Branding', pt: 'Branding', zh: '品牌设计', ja: 'ブランディング' },
    'Render 3D':         { en: '3D Render', fr: 'Rendu 3D', pt: 'Render 3D', zh: '3D 渲染', ja: '3Dレンダー' },
    'Proceso':           { en: 'Process', fr: 'Processus', pt: 'Processo', zh: '流程', ja: 'プロセス' },
    'Animación':         { en: 'Animation', fr: 'Animation', pt: 'Animação', zh: '动画', ja: 'アニメーション' },
    'Animación 3D':      { en: '3D Animation', fr: 'Animation 3D', pt: 'Animação 3D', zh: '3D 动画', ja: '3Dアニメーション' },
    'Visualización 3D':  { en: '3D Visualization', fr: 'Visualisation 3D', pt: 'Visualização 3D', zh: '3D 可视化', ja: '3Dビジュアライゼーション' },
    'Fotomontaje':       { en: 'Photo montage', fr: 'Photomontage', pt: 'Fotomontagem', zh: '照片合成', ja: 'フォトモンタージュ' },

    // cargos
    'Administradora de empresas':       { en: 'Business administrator', fr: 'Administratrice d’entreprise', pt: 'Administradora de empresas', zh: '企业管理师', ja: '経営管理者' },
    'Fundador de cafetería':            { en: 'Coffee shop founder', fr: 'Fondateur d’un café', pt: 'Fundador de cafeteria', zh: '咖啡馆创始人', ja: 'カフェの創業者' },
    'Diseñadora de producto':           { en: 'Product designer', fr: 'Designer produit', pt: 'Designer de produto', zh: '产品设计师', ja: 'プロダクトデザイナー' },
    'Consultora en marketing digital':  { en: 'Digital marketing consultant', fr: 'Consultante en marketing digital', pt: 'Consultora de marketing digital', zh: '数字营销顾问', ja: 'デジタルマーケティングコンサルタント' },
    'Contador':                         { en: 'Accountant', fr: 'Comptable', pt: 'Contador', zh: '会计师', ja: '会計士' },
    'Gerente de operaciones':           { en: 'Operations manager', fr: 'Responsable des opérations', pt: 'Gerente de operações', zh: '运营经理', ja: 'オペレーションマネージャー' },
    'Directora de startup':             { en: 'Startup director', fr: 'Directrice de start-up', pt: 'Diretora de startup', zh: '初创公司总监', ja: 'スタートアップのディレクター' },
    'Ingeniero civil':                  { en: 'Civil engineer', fr: 'Ingénieur civil', pt: 'Engenheiro civil', zh: '土木工程师', ja: '土木技術者' },
    'Directora de mercadeo':            { en: 'Marketing director', fr: 'Directrice marketing', pt: 'Diretora de marketing', zh: '市场总监', ja: 'マーケティングディレクター' },
    // cargos con empresa: {0} es el nombre de la empresa y no se traduce
    'Directora Creativa, {0}':          { en: 'Creative Director, {0}', fr: 'Directrice créative, {0}', pt: 'Diretora criativa, {0}', zh: '创意总监，{0}', ja: 'クリエイティブディレクター、{0}' },
    'Arquitecto, {0}':                  { en: 'Architect, {0}', fr: 'Architecte, {0}', pt: 'Arquiteto, {0}', zh: '建筑师，{0}', ja: '建築家、{0}' },
    'Arquitecta, {0}':                  { en: 'Architect, {0}', fr: 'Architecte, {0}', pt: 'Arquiteta, {0}', zh: '建筑师，{0}', ja: '建築家、{0}' },

    // aria-label de las estrellas
    '{0} de 5 estrellas':               { en: '{0} out of 5 stars', fr: '{0} sur 5 étoiles', pt: '{0} de 5 estrelas', zh: '5 星满分，{0} 星', ja: '5つ星中{0}' }
  };

  // ---------- Mezcla en ARTIFY_I18N_EXTRA (sin borrar lo que otros scripts ya pusieron) ----------
  var X = window.ARTIFY_I18N_EXTRA = window.ARTIFY_I18N_EXTRA || {};
  for (var i = 0; i < LANGS.length; i++) {
    var code = LANGS[i];
    var d = X[code] = X[code] || {};
    var q = QUOTES[code], k, v;
    for (k in TEXTS) {
      if (TEXTS.hasOwnProperty(k) && TEXTS[k][code]) {
        d['\u201C' + k + '\u201D'] = q[0] + TEXTS[k][code] + q[1];
      }
    }
    for (k in LABELS) {
      if (LABELS.hasOwnProperty(k) && LABELS[k][code] && !d.hasOwnProperty(k)) {
        d[k] = LABELS[k][code];
      }
    }
  }
})();
