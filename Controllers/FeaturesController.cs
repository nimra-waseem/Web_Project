using Microsoft.AspNetCore.Mvc;

namespace WEB_PROJECT.Controllers
{
    public class FeaturesController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
