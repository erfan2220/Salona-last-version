import './error.css';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ROUTES_OBJECT from '@/routes/RoutesObject';

const ErrorPage = ({ type = '404' }: { type?: '403' | '404' }) => {
  return (
    <div className="Error404_wrapper">
      <div className="container_404 stars_container">
        {new Array(30).fill('').map((_, index) => (
          <div key={index} className="star-1"></div>
        ))}
        {new Array(30).fill('').map((_, index) => (
          <div key={index} className="star-2"></div>
        ))}
      </div>
      <div className="container_404 birds_container">
        {new Array(6).fill('').map((_, index) => (
          <div className="bird bird-anim" key={index}>
            <div className="bird-container">
              <div className="wing wing-left">
                <div className="wing-left-top"></div>
              </div>
              <div className="wing wing-right">
                <div className="wing-right-top"></div>
              </div>
            </div>
          </div>
        ))}
        <div className="content_container">
          <div className="title">
            <div className="number">{type === '404' ? '4' : '3'}</div>
            <div className="moon">
              <div className="face">
                <div className="mouth"></div>
                <div className="eyes">
                  <div className="eye-left"></div>
                  <div className="eye-right"></div>
                </div>
              </div>
            </div>
            <div className="number">4</div>
          </div>
          <br />
          <br />
          {type === '404' ? (
            <>
              <div className="subtitle mt-5 mb-3 text-3xl">
                آدرس مورد نظر یافت نشد
              </div>
              <p className="subtitle mt-3 mb-5 text-xl">
                لطفا درستی آدرس وارد شده در url وبسایت را بررسی نمایید.
              </p>
            </>
          ) : (
            <>
              <div className="subtitle mt-5 mb-3 text-3xl">عدم دسترسی</div>
              <p className="subtitle mt-3 mb-5 text-xl">
                حساب کاربری شما برای ورود به این بخش مجوز ندارد. با تمدید
                اشتراک، می‌توانید به تمام امکانات دسترسی داشته باشید.
              </p>
            </>
          )}
          <br />
          <br />
          <Link to={ROUTES_OBJECT.home}>
            <Button size="lg" variant="outline" className="text-primary">
              بازگشت به صفحه اصلی
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
