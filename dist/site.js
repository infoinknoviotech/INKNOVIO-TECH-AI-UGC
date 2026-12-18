// FAQ Accordion Handler
document.querySelectorAll('#faq-accordion .faq-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.faq-item');
    const content = item.querySelector('.faq-content');
    const icon = trigger.querySelector('.faq-icon');
    const isOpen = !content.classList.contains('hidden');

    // Close all items
    document.querySelectorAll('#faq-accordion .faq-content').forEach(c => c.classList.add('hidden'));
    document.querySelectorAll('#faq-accordion .faq-icon').forEach(i => {
      i.textContent = 'add';
      i.classList.remove('rotate-45');
    });

    // Toggle current item
    if (!isOpen) {
      content.classList.remove('hidden');
      icon.textContent = 'close';
      icon.classList.add('rotate-45');
    }
  });
});

// Portfolio Filter Switcher
document.querySelectorAll('#portfolio-filters .filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#portfolio-filters .filter-btn').forEach(b => {
      b.className = 'filter-btn px-space-md py-space-xs rounded-full font-label-sm text-xs bg-surface-container text-on-surface-variant hover:text-on-surface transition-all';
    });
    btn.className = 'filter-btn active px-space-md py-space-xs rounded-full font-label-sm text-xs bg-primary-container text-on-primary-container transition-all';
  });
});

const submitJsonForm = async (form, endpoint, errorElement, successElement, successForm) => {
  errorElement.classList.add('hidden');
  const body = JSON.stringify(Object.fromEntries(new FormData(form)));
  let response;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body
    });
    if (![502, 503, 504].includes(response.status) || attempt === 1) break;
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  let result;
  try {
    result = await response.json();
  } catch {
    if (!response.ok) {
      throw new Error(`The server returned an unexpected response (HTTP ${response.status}). Please try again.`);
    }
    throw new Error('The server returned an invalid response. Please try again.');
  }
  if (!response.ok) {
    throw new Error(result.error || 'Please check your information and try again.');
  }
  if (result?.ok !== true) throw new Error('The server could not confirm your request. Please try again.');
  successForm.classList.add('hidden');
  successElement.classList.remove('hidden');
};

const fileToDataUrl = (file) => new Promise((resolve, reject) => {
  if (!file) return resolve('');
  const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!validTypes.includes(file.type)) return reject(new Error('Please upload a JPG, JPEG, PNG, or WEBP image.'));
  if (file.size > 10 * 1024 * 1024) return reject(new Error('The product image must be 10MB or smaller.'));
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      const maxDimension = 1600;
      const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        if (!blob) return reject(new Error('Your image could not be processed. Please try again.'));
        const compressedReader = new FileReader();
        compressedReader.onload = () => resolve(String(compressedReader.result || ''));
        compressedReader.onerror = () => reject(new Error('Your image could not be processed. Please try again.'));
        compressedReader.readAsDataURL(blob);
      }, 'image/jpeg', 0.82);
    };
    image.onerror = () => reject(new Error('Your image could not be read. Please try again.'));
    image.src = String(reader.result || '');
  };
  reader.onerror = () => reject(new Error('Your image could not be read. Please try again.'));
  reader.readAsDataURL(file);
});

const leadForm = document.getElementById('lead-form');
const leadError = document.getElementById('lead-error');
const customSpendField = document.getElementById('custom-spend-field');
const customSpend = document.getElementById('custom-spend');
let leadSubmissionInFlight = false;
document.getElementById('lead-spend').addEventListener('change', (event) => {
  const isCustom = event.target.value === 'Custom Price';
  customSpendField.classList.toggle('hidden', !isCustom);
  customSpendField.classList.toggle('flex', isCustom);
  customSpend.required = isCustom;
});
leadForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (leadSubmissionInFlight) return;
  leadSubmissionInFlight = true;
  const submitButton = leadForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  try {
    await submitJsonForm(leadForm, '/api/leads', leadError, document.getElementById('form-success'), leadForm);
  } catch (error) {
    leadError.textContent = error.message;
    leadError.classList.remove('hidden');
  } finally {
    leadSubmissionInFlight = false;
    submitButton.disabled = false;
  }
});

const strategyModal = document.getElementById('strategy-modal');
const strategyForm = document.getElementById('strategy-form');
const strategyError = document.getElementById('strategy-error');
const strategyFileInput = strategyForm.querySelector('input[name="productImage"]');
const strategyFileName = document.getElementById('strategy-file-name');
const strategyFileRemove = document.getElementById('strategy-file-remove');
let strategySubmissionInFlight = false;
const resetStrategyFile = () => {
  strategyFileInput.value = '';
  strategyForm.querySelector('input[name="productImageDataUrl"]').value = '';
  strategyForm.querySelector('input[name="productImageName"]').value = '';
  strategyFileName.textContent = 'No file chosen';
  strategyFileName.classList.remove('text-on-surface');
  strategyFileName.classList.add('text-on-surface-variant');
  strategyFileRemove.classList.add('hidden');
  strategyFileRemove.classList.remove('flex');
};
strategyFileInput.addEventListener('change', () => {
  const selectedFile = strategyFileInput.files?.[0];
  if (!selectedFile) return resetStrategyFile();
  strategyFileName.textContent = selectedFile.name;
  strategyFileName.classList.remove('text-on-surface-variant');
  strategyFileName.classList.add('text-on-surface');
  strategyFileRemove.classList.remove('hidden');
  strategyFileRemove.classList.add('flex');
});
strategyFileRemove.addEventListener('click', resetStrategyFile);
const openStrategyCall = () => {
  strategyModal.classList.remove('hidden');
  strategyModal.classList.add('flex');
  document.documentElement.classList.add('modal-open');
  document.body.classList.add('modal-open');
};
const closeStrategyCall = () => {
  strategyModal.classList.add('hidden');
  strategyModal.classList.remove('flex');
  if (!document.querySelector('.auth-backdrop, #video-lightbox.flex')) {
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
  }
};
document.getElementById('open-strategy-call').addEventListener('click', openStrategyCall);
document.getElementById('close-strategy-call').addEventListener('click', closeStrategyCall);
strategyModal.addEventListener('click', (event) => {
  if (event.target === strategyModal) closeStrategyCall();
});
strategyForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (strategySubmissionInFlight) return;
  strategySubmissionInFlight = true;
  const submitButton = strategyForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  const productImage = strategyFileInput?.files?.[0];
  const data = Object.fromEntries(new FormData(strategyForm));
  try {
    const selectedPlatforms = [...strategyForm.querySelectorAll('input[name="targetedPlatforms"]:checked')].map((item) => item.value);
    if (!selectedPlatforms.length) throw new Error('Please select at least one targeted platform.');
    if (!data.name || String(data.name).trim().length < 2) throw new Error('Please enter your full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email || ''))) throw new Error('Please enter a valid email address.');
    if (!data.niche || String(data.niche).trim().length < 2) throw new Error('Please enter your niche.');
    if (!productImage) throw new Error('Please upload a product image.');
    if (!data.productDetailsRequirements || String(data.productDetailsRequirements).trim().length < 10) throw new Error('Please add your product details and requirements.');
    const imageData = productImage ? await fileToDataUrl(productImage) : '';
    if (productImage && !imageData) throw new Error('Please upload a valid product image.');
    strategyForm.productImageDataUrl.value = imageData;
    strategyForm.productImageName.value = productImage ? productImage.name : '';
    const payload = {
      name: data.name,
      email: data.email,
      niche: data.niche,
      targetedPlatforms: selectedPlatforms,
      productDetailsRequirements: data.productDetailsRequirements,
      productImageDataUrl: imageData,
      productImageName: productImage ? productImage.name : ''
    };
    const response = await fetch('/api/strategy-calls', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      const result = await response.json();
      throw new Error(result.error || 'Your submission could not be sent.');
    }
    strategyForm.reset();
    strategyForm.classList.add('hidden');
    document.getElementById('strategy-success').classList.remove('hidden');
    document.getElementById('strategy-success').classList.add('flex');
  } catch (error) {
    strategyError.textContent = error.message;
    strategyError.classList.remove('hidden');
  } finally {
    strategySubmissionInFlight = false;
    submitButton.disabled = false;
  }
});

const bindLogoScroll = () => {
  document.querySelectorAll('a.brand-logo-link').forEach((logoLink) => {
    if (logoLink.dataset.scrollBound) return;
    logoLink.dataset.scrollBound = 'true';
    logoLink.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      window.history.replaceState(null, '', '#home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 0);
    });
  });
};
bindLogoScroll();
document.addEventListener('DOMContentLoaded', bindLogoScroll);

const bindConnectUs = () => {
  const emailLink = document.querySelector('footer a[href^="mailto:"]');
  const connectColumn = emailLink?.closest('ul')?.parentElement;
  if (!emailLink || !connectColumn || connectColumn.dataset.connectBound) return;
  connectColumn.dataset.connectBound = 'true';
  connectColumn.querySelector('span')?.replaceChildren(document.createTextNode('Connect Us'));
  const emailAddress = emailLink.textContent.trim();
  const linkedinUrl = 'https://www.linkedin.com/company/inknoviotech/home/';
  const contactLinks = document.createElement('ul');
  contactLinks.className = 'connect-us-links flex flex-col gap-space-xs';
  contactLinks.innerHTML = `<li role="none"><a class="inline-flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="${emailLink.href}" aria-label="Email INKNOVIO TECH"><span class="material-symbols-outlined text-primary-container" aria-hidden="true">mail</span><span>${emailAddress}</span></a></li><li role="none"><a class="inline-flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="${linkedinUrl}" target="_blank" rel="noopener noreferrer" aria-label="INKNOVIO TECH on LinkedIn"><span class="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-primary-container text-xs font-bold leading-none text-on-primary-container" aria-hidden="true">in</span><span>LinkedIn</span></a></li>`;
  connectColumn.querySelector('ul')?.replaceWith(contactLinks);
};
document.addEventListener('DOMContentLoaded', bindConnectUs);
bindConnectUs();

const bindFounders = () => {
  const footer = document.querySelector('footer > div');
  const footerBottom = footer?.querySelector(':scope > .pt-space-xl');
  if (!footer || !footerBottom || footer.querySelector('[data-footer-founders]')) return;

  const founders = [
    { name: 'Muhammed Abdul Hadi', linkedin: 'https://www.linkedin.com/in/muhammed-abdul-hadi/' },
    { name: 'Muneeb Ali', linkedin: 'https://www.linkedin.com/in/muneeb-ali-891337301/' },
    { name: 'Habib ur Rehman Khan', linkedin: 'https://www.linkedin.com/in/habib-ur-rehman-khan-b237b432a/' }
  ];
  const foundersSection = document.createElement('section');
  foundersSection.dataset.footerFounders = 'true';
  foundersSection.className = 'mt-space-lg border-t border-outline-variant pt-space-lg';
  foundersSection.setAttribute('aria-labelledby', 'footer-founders-title');

  const heading = document.createElement('h2');
  heading.id = 'footer-founders-title';
  heading.className = 'mb-space-lg text-center font-headline-md text-headline-md uppercase tracking-wider text-primary-container';
  heading.textContent = 'Founders';
  foundersSection.append(heading);

  const founderGrid = document.createElement('div');
  founderGrid.className = 'mx-auto grid max-w-4xl grid-cols-1 gap-space-lg sm:grid-cols-3';
  founders.forEach(({ name, linkedin }) => {
    const founder = document.createElement('div');
    founder.className = 'flex min-w-0 flex-col items-center gap-space-xs text-center';

    const founderName = document.createElement('h3');
    founderName.className = 'font-label-lg text-label-lg text-on-surface';
    founderName.textContent = name;

    const linkedinLink = document.createElement('a');
    linkedinLink.className = 'inline-flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant transition-colors hover:text-primary';
    linkedinLink.href = linkedin;
    linkedinLink.target = '_blank';
    linkedinLink.rel = 'noopener noreferrer';
    linkedinLink.setAttribute('aria-label', `${name} on LinkedIn`);

    const linkedinIcon = document.createElement('span');
    linkedinIcon.className = 'inline-flex h-5 w-5 items-center justify-center rounded-sm bg-primary-container text-xs font-bold leading-none text-on-primary-container';
    linkedinIcon.setAttribute('aria-hidden', 'true');
    linkedinIcon.textContent = 'in';
    linkedinLink.append(linkedinIcon, document.createTextNode('LinkedIn'));

    founder.append(founderName, linkedinLink);
    founderGrid.append(founder);
  });
  foundersSection.append(founderGrid);
  footer.insertBefore(foundersSection, footerBottom);
};
document.addEventListener('DOMContentLoaded', bindFounders);
bindFounders();
