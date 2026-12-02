const registrationFrame = document.querySelector(".local-form");
const registrationContainer = registrationFrame.parentElement;
let formObserver;
let resizeRequest = 0;

function fitRegistrationFrame() {
  formObserver?.disconnect();
  cancelAnimationFrame(resizeRequest);
  resizeRequest = 0;

  const body = registrationFrame.contentDocument?.body;
  if (!body) return;

  const resize = () => {
    const height = body.offsetHeight;
    if (height && registrationContainer.style.height !== `${height}px`) {
      registrationFrame.height = String(height);
      registrationContainer.style.height = `${height}px`;
    }
  };

  resize();
  formObserver = new ResizeObserver(() => {
    if (resizeRequest) return;
    resizeRequest = requestAnimationFrame(() => {
      resizeRequest = 0;
      resize();
    });
  });
  formObserver.observe(body);
}

registrationFrame.addEventListener("load", fitRegistrationFrame);
fitRegistrationFrame();
