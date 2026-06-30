document.addEventListener('DOMContentLoaded', () =>
{
    const entete = document.getElementById('entete');
    const burger = document.getElementById('burger');
    const navigation = document.getElementById('navigation');
    const liensNav = document.querySelectorAll('.lien-nav');
    const curseurLueur = document.getElementById('curseurLueur');
    const roleAnime = document.getElementById('roleAnime');

    window.addEventListener('scroll', () =>
    {
        if (window.scrollY > 60)
        {
            entete.classList.add('reduit');
        }
        else
        {
            entete.classList.remove('reduit');
        }
        majLienActif();
    });

    burger.addEventListener('click', () =>
    {
        burger.classList.toggle('actif');
        navigation.classList.toggle('ouvert');
    });

    liensNav.forEach((lien) =>
    {
        lien.addEventListener('click', () =>
        {
            burger.classList.remove('actif');
            navigation.classList.remove('ouvert');
        });
    });

    function majLienActif()
    {
        const sections = document.querySelectorAll('section[id]');
        let courante = '';
        sections.forEach((section) =>
        {
            const haut = section.offsetTop - 120;
            if (window.scrollY >= haut)
            {
                courante = section.getAttribute('id');
            }
        });
        liensNav.forEach((lien) =>
        {
            lien.classList.remove('actif');
            if (lien.getAttribute('href') === '#' + courante)
            {
                lien.classList.add('actif');
            }
        });
    }

    let sourisX = window.innerWidth / 2;
    let sourisY = window.innerHeight / 2;
    let lueurX = sourisX;
    let lueurY = sourisY;

    window.addEventListener('mousemove', (evenement) =>
    {
        sourisX = evenement.clientX;
        sourisY = evenement.clientY;
    });

    function animerLueur()
    {
        lueurX += (sourisX - lueurX) * 0.12;
        lueurY += (sourisY - lueurY) * 0.12;
        curseurLueur.style.transform = `translate(${lueurX}px, ${lueurY}px) translate(-50%, -50%)`;
        requestAnimationFrame(animerLueur);
    }
    animerLueur();

    const roles = ['Développeur Full-Stack', 'Créatif & rigoureux', 'Passionné de code', 'Étudiant à Keyce'];
    let indexRole = 0;
    let indexLettre = 0;
    let efface = false;

    function taper()
    {
        const motActuel = roles[indexRole];
        if (efface)
        {
            indexLettre--;
        }
        else
        {
            indexLettre++;
        }
        roleAnime.textContent = motActuel.substring(0, indexLettre);
        let vitesse = efface ? 45 : 90;
        if (!efface && indexLettre === motActuel.length)
        {
            vitesse = 1800;
            efface = true;
        }
        else if (efface && indexLettre === 0)
        {
            efface = false;
            indexRole = (indexRole + 1) % roles.length;
            vitesse = 400;
        }
        setTimeout(taper, vitesse);
    }
    taper();

    const observateur = new IntersectionObserver((entrees) =>
    {
        entrees.forEach((entree) =>
        {
            if (entree.isIntersecting)
            {
                entree.target.classList.add('visible');
                if (entree.target.classList.contains('competences'))
                {
                    lancerBarres();
                }
                if (entree.target.classList.contains('apropos'))
                {
                    lancerCompteurs();
                }
                observateur.unobserve(entree.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach((element) =>
    {
        observateur.observe(element);
    });

    const sectionsAnimees = document.querySelectorAll('.competences, .apropos');
    sectionsAnimees.forEach((section) =>
    {
        observateur.observe(section);
    });

    function lancerBarres()
    {
        document.querySelectorAll('.comp-liste i').forEach((barre) =>
        {
            const niveau = barre.getAttribute('data-niveau');
            barre.style.setProperty('--remplissage', niveau + '%');
            barre.classList.add('anime');
        });
    }

    function lancerCompteurs()
    {
        document.querySelectorAll('.stat-nombre').forEach((compteur) =>
        {
            const cible = parseInt(compteur.getAttribute('data-cible'), 10);
            let valeur = 0;
            const pas = Math.max(1, Math.ceil(cible / 40));
            const intervalle = setInterval(() =>
            {
                valeur += pas;
                if (valeur >= cible)
                {
                    valeur = cible;
                    clearInterval(intervalle);
                }
                compteur.textContent = valeur;
            }, 35);
        });
    }

    document.querySelectorAll('[data-tilt]').forEach((carte) =>
    {
        carte.addEventListener('mousemove', (evenement) =>
        {
            const rect = carte.getBoundingClientRect();
            const x = evenement.clientX - rect.left;
            const y = evenement.clientY - rect.top;
            const rotX = ((y - rect.height / 2) / rect.height) * -8;
            const rotY = ((x - rect.width / 2) / rect.width) * 8;
            carte.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
        });

        carte.addEventListener('mouseleave', () =>
        {
            carte.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
});