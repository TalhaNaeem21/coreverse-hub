CREATE OR REPLACE FUNCTION public.submit_enrollment(_full_name TEXT, _email TEXT, _phone TEXT, _course TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _user_id UUID;
BEGIN
  IF char_length(trim(_full_name)) < 2 OR char_length(_full_name) > 100 THEN
    RAISE EXCEPTION 'Invalid name';
  END IF;
  IF _email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR char_length(_email) > 255 THEN
    RAISE EXCEPTION 'Invalid email';
  END IF;
  IF char_length(trim(_phone)) < 7 OR char_length(_phone) > 20 THEN
    RAISE EXCEPTION 'Invalid phone';
  END IF;
  IF char_length(trim(_course)) < 1 OR char_length(_course) > 100 THEN
    RAISE EXCEPTION 'Invalid course';
  END IF;

  INSERT INTO public.users (full_name, email, phone)
  VALUES (trim(_full_name), lower(trim(_email)), trim(_phone))
  ON CONFLICT (email) DO UPDATE SET full_name = EXCLUDED.full_name, phone = EXCLUDED.phone
  RETURNING id INTO _user_id;

  INSERT INTO public.enrollments (user_id, course) VALUES (_user_id, trim(_course));
END;
$$;

REVOKE INSERT ON public.users FROM anon;
REVOKE INSERT ON public.enrollments FROM anon;
DROP POLICY "Anyone can register as an applicant" ON public.users;
DROP POLICY "Anyone can submit an enrollment" ON public.enrollments;

GRANT EXECUTE ON FUNCTION public.submit_enrollment(TEXT, TEXT, TEXT, TEXT) TO anon;