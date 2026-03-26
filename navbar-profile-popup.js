(function () {
    const MODAL_ID = "profile-photo-modal";

    function ensureModal() {
        let modal = document.getElementById(MODAL_ID);
        if (modal) {
            return modal;
        }

        modal = document.createElement("div");
        modal.id = MODAL_ID;
        modal.className = "profile-photo-modal-backdrop";
        modal.innerHTML = [
            '<div class="profile-photo-modal" role="dialog" aria-modal="true" aria-label="Modifier la photo de profil">',
            '  <div class="profile-photo-modal-head">',
            '    <div>',
            '      <p style="margin:0;color:#ffffff;font-size:14px;font-weight:800;">Photo de profil</p>',
            '    </div>',
            '    <button type="button" class="profile-btn-secondary" data-profile-close>Fermer</button>',
            '  </div>',
            '  <div class="profile-photo-modal-body">',
            '    <div style="display:flex;align-items:center;gap:0.9rem;margin-bottom:1rem;">',
            '      <div class="profile-photo-preview">',
            '        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Aperçu photo" style="width:100%;height:100%;object-fit:cover;">',
            '      </div>',
            '      <div>',
            '        <p style="margin:0;color:#ffffff;font-size:12px;font-weight:700;">Felix L.</p>',
            '        <p id="profile-photo-filename" style="margin:6px 0 0;color:#6b7280;font-size:11px;">Aucun fichier sélectionné</p>',
            '      </div>',
            '    </div>',
            '    <label class="profile-photo-action" for="profile-photo-input">',
            '      <i class="fas fa-image" style="margin-right:8px;"></i>Choisir une nouvelle photo',
            '    </label>',
            '    <input id="profile-photo-input" type="file" accept="image/*" style="display:none;">',
            '  </div>',
            '  <div class="profile-photo-modal-foot">',
            '    <button type="button" class="profile-btn-secondary" data-profile-close>Annuler</button>',
            '    <button type="button" class="profile-btn-primary" data-profile-close>Appliquer</button>',
            '  </div>',
            '</div>'
        ].join("\n");

        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                closeProfilePhotoPopup();
            }
        });

        document.body.appendChild(modal);
        return modal;
    }

    function openProfilePhotoPopup() {
        const modal = ensureModal();
        modal.classList.add("is-open");

        const input = document.getElementById("profile-photo-input");
        const fileName = document.getElementById("profile-photo-filename");
        if (input && fileName) {
            input.value = "";
            fileName.textContent = "Aucun fichier sélectionné";
        }
    }

    function closeProfilePhotoPopup() {
        const modal = document.getElementById(MODAL_ID);
        if (modal) {
            modal.classList.remove("is-open");
        }
    }

    function bindTriggers() {
        const triggers = document.querySelectorAll(".navbar-profile-trigger");
        triggers.forEach(function (trigger) {
            if (trigger.dataset.profilePopupBound === "true") {
                return;
            }

            trigger.dataset.profilePopupBound = "true";
            trigger.addEventListener("click", openProfilePhotoPopup);
        });

        const modal = ensureModal();
        modal.querySelectorAll("[data-profile-close]").forEach(function (btn) {
            if (btn.dataset.profileCloseBound === "true") {
                return;
            }

            btn.dataset.profileCloseBound = "true";
            btn.addEventListener("click", closeProfilePhotoPopup);
        });

        const input = document.getElementById("profile-photo-input");
        const fileName = document.getElementById("profile-photo-filename");
        if (input && fileName && input.dataset.profileInputBound !== "true") {
            input.dataset.profileInputBound = "true";
            input.addEventListener("change", function () {
                if (input.files && input.files.length > 0) {
                    fileName.textContent = input.files[0].name;
                } else {
                    fileName.textContent = "Aucun fichier sélectionné";
                }
            });
        }
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeProfilePhotoPopup();
        }
    });

    window.openProfilePhotoPopup = openProfilePhotoPopup;
    window.closeProfilePhotoPopup = closeProfilePhotoPopup;

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bindTriggers);
    } else {
        bindTriggers();
    }
})();
