'use strict';

// Intercepta exclusivamente los bancos de preguntas cuando la app corre
// dentro del WebView Android. Esto evita los bloqueos de fetch(file://...).
(function installQuestionAssetLoader() {
  const originalFetch = typeof window.fetch === 'function' ? window.fetch.bind(window) : null;
  const questionFile = /^(?:questions(?:_[a-z0-9_]+)?|bank44_original_\d{2}|cleaned_bank_\d{2}|primer_parcial_\d{2}|nomenclatura_etimologia_300|expediente_clinico_300|laboratorio_ortodoncia_ortopedia_300|category_01_anatomia_cabeza_cuello|category_02_anatomia_dental|category_03_anestesia_dental|category_04_aparatos_dentomaxilares|category_05_cariologia|category_06_cirugia_oral|category_07_datos_curiosos_odontologia|category_08_desarrollo_craneofacial_oclusion_embrionaria|category_09_endodoncia|category_10_enfermedades_sistemicas_odontologia|category_11_farmacologia_odontologia|category_12_fisiologia_oral|category_13_historia_odontologia|category_14_laboratorio_ortodoncia_ortopedia|category_15_materiales_dentales|category_16_microbiologia_oral|category_17_nomenclatura|category_18_oclusion|category_19_odontopediatria|category_20_operatoria_dental|category_21_ortodoncia_correctiva|category_22_ortodoncia_interceptiva|category_23_ortodoncia_preventiva|category_24_patologia_oral|category_25_periodoncia|category_26_protesis_dental|category_27_urgencias_odontologicas)\.json$/i;

  window.fetch = function dentistasFetch(input, init) {
    const requested = typeof input === 'string' ? input : (input && input.url) || '';
    const cleanName = requested.split('?')[0].split('#')[0].split('/').pop();

    if (questionFile.test(cleanName)) {
      try {
        const text = window.AndroidAssets?.readText?.(cleanName) || (window.Android && typeof Android.getAssetText === 'function' ? Android.getAssetText(cleanName) : '');
        if (text) {
          const parsed = JSON.parse(text);
          return Promise.resolve({
            ok: true,
            status: 200,
            statusText: 'OK',
            url: requested,
            json: () => Promise.resolve(parsed),
            text: () => Promise.resolve(text)
          });
        }
      } catch (error) {
        console.error('No se pudo leer el banco nativo:', cleanName, error);
      }
    }

    if (originalFetch) return originalFetch(input, init);
    return Promise.reject(new Error('fetch no disponible para ' + requested));
  };

  window.__DENTISTAS_NATIVE_QUESTION_LOADER__ = true;
})();
