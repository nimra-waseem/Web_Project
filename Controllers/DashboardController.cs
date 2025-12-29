using Microsoft.AspNetCore.Mvc;

namespace WEB_PROJECT.Controllers
{
    public class DashboardController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
